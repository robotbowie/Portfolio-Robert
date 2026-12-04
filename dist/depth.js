"use strict";
(() => {
    const canvas = document.querySelector(".system-depth");
    if (!canvas)
        return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
    if (!gl)
        return;
    function shader(context, type, source) {
        const result = context.createShader(type);
        if (!result)
            return null;
        context.shaderSource(result, source);
        context.compileShader(result);
        return context.getShaderParameter(result, context.COMPILE_STATUS) ? result : null;
    }
    const vertex = shader(gl, gl.VERTEX_SHADER, `
    attribute vec3 position;
    attribute vec3 normal;
    uniform float aspect, spin, tilt, lift, width;
    varying vec3 surfaceNormal, local;
    vec3 rotate(vec3 v) {
      float c = cos(spin), s = sin(spin);
      v = vec3(c*v.x+s*v.z, v.y, -s*v.x+c*v.z);
      c = cos(tilt); s = sin(tilt);
      return vec3(v.x, c*v.y-s*v.z, s*v.y+c*v.z);
    }
    void main() {
      local = position;
      surfaceNormal = rotate(normal);
      vec3 point = rotate(vec3(position.x*width,position.y+lift,position.z*width));
      float depth = 5.6-point.z;
      gl_Position = vec4(point.x*3.25/aspect,point.y*3.25,depth-1.0,depth);
    }`);
    const fragment = shader(gl, gl.FRAGMENT_SHADER, `
    precision mediump float;
    uniform float layer, pulse;
    varying vec3 surfaceNormal, local;
    void main() {
      vec3 n = normalize(surfaceNormal);
      vec3 light = normalize(vec3(-.6,.8,.65));
      float diffuse = max(dot(n,light),0.0);
      float shine = pow(max(dot(n, normalize(light+vec3(0.,0.,1.))),0.0),16.0);
      vec3 color = vec3(.11,.13,.15)+diffuse*vec3(.29,.32,.36)+shine*.45;
      float marks = smoothstep(.46,.49,abs(fract(local.x*10.0)-.5));
      color -= vec3(marks*.035);
      float trace = 1.0-smoothstep(.015,.041,abs(local.x+local.z*.36-.11));
      float border = smoothstep(.915,.986,max(abs(local.x),abs(local.z)));
      float top = step(.07,local.y);
      color += top*border*vec3(.21,.19,.17);
      color = mix(color, vec3(.98,.29,.11)*(0.73+pulse*.27), top*trace*step(.5,layer));
      gl_FragColor = vec4(color,1.);
    }`);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program)
        return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
        return;
    gl.useProgram(program);
    // Extrude a clipped square. Flat normals give each machined edge distinct lighting.
    const outline = [[-.82, -1], [.82, -1], [1, -.82], [1, .82], [.82, 1], [-.82, 1], [-1, .82], [-1, -.82]];
    const vertices = [];
    const y = .08;
    for (let i = 0; i < outline.length; i++) {
        const [x1, z1] = outline[i];
        const [x2, z2] = outline[(i + 1) % outline.length];
        vertices.push(0, y, 0, 0, 1, 0, x1, y, z1, 0, 1, 0, x2, y, z2, 0, 1, 0);
        vertices.push(0, -y, 0, 0, -1, 0, x2, -y, z2, 0, -1, 0, x1, -y, z1, 0, -1, 0);
        const length = Math.hypot(x2 - x1, z2 - z1);
        const nx = (z2 - z1) / length, nz = (x1 - x2) / length;
        for (const point of [[x1, y, z1], [x1, -y, z1], [x2, -y, z2], [x1, y, z1], [x2, -y, z2], [x2, y, z2]]) {
            vertices.push(...point, nx, 0, nz);
        }
    }
    const buffer = gl.createBuffer();
    if (!buffer)
        return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    for (const [name, offset] of [["position", 0], ["normal", 12]]) {
        const location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 24, offset);
    }
    gl.enable(gl.DEPTH_TEST);
    const uniforms = Object.fromEntries(["aspect", "spin", "tilt", "lift", "width", "layer", "pulse"]
        .map(name => [name, gl.getUniformLocation(program, name)]));
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const figure = canvas.parentElement;
    let animation = 0;
    let visible = true;
    let lost = false;
    function draw(context, time) {
        const bounds = canvas.getBoundingClientRect();
        const scale = Math.min(devicePixelRatio || 1, 1.5);
        const width = Math.round(bounds.width * scale);
        const height = Math.round(bounds.height * scale);
        if (!width || !height)
            return;
        if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
        }
        context.viewport(0, 0, width, height);
        context.clear(context.COLOR_BUFFER_BIT | context.DEPTH_BUFFER_BIT);
        context.uniform1f(uniforms.aspect, width / height);
        context.uniform1f(uniforms.spin, .62 + time * .22);
        context.uniform1f(uniforms.tilt, .66);
        context.uniform1f(uniforms.pulse, .5 + .5 * Math.sin(time * 1.5));
        for (let i = 0; i < 4; i++) {
            context.uniform1f(uniforms.layer, i);
            context.uniform1f(uniforms.width, 1.16 - i * .095);
            context.uniform1f(uniforms.lift, (i - 1.5) * .53 + Math.sin(time + i * .6) * .075);
            context.drawArrays(context.TRIANGLES, 0, vertices.length / 6);
        }
    }
    function update() {
        cancelAnimationFrame(animation);
        if (lost || !visible || document.hidden)
            return;
        const frame = (ms) => {
            draw(gl, motion.matches ? 0 : ms / 1000);
            if (!motion.matches)
                animation = requestAnimationFrame(frame);
        };
        animation = requestAnimationFrame(frame);
    }
    figure.classList.add("has-depth");
    canvas.addEventListener("webglcontextlost", () => {
        lost = true;
        figure.classList.remove("has-depth");
        cancelAnimationFrame(animation);
    });
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(figure);
    new ResizeObserver(update).observe(figure);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    update();
})();
