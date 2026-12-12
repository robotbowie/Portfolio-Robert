"use strict";
(() => {
    const sky = document.querySelector(".night-sky");
    if (sky) {
        const distant = document.createElement("div");
        distant.className = "sky-layer sky-layer-distant";
        const nearby = document.createElement("div");
        nearby.className = "sky-layer sky-layer-nearby";
        let seed = 714;
        function nextPosition() {
            seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
            return seed / 4294967296;
        }
        for (let i = 0; i < 120; i++) {
            const star = document.createElement("i");
            const spark = i < 9;
            star.className = spark ? "sky-star sky-spark" : "sky-star";
            star.style.left = `${nextPosition() * 100}%`;
            star.style.top = `${nextPosition() * 100}%`;
            star.style.setProperty("--size", `${spark ? 3 : 1 + nextPosition() * 1.5}px`);
            star.style.setProperty("--strength", String(.19 + nextPosition() * .63));
            if (spark)
                star.style.animationDelay = `${-nextPosition() * 8}s`;
            (i < 30 ? nearby : distant).append(star);
        }
        sky.append(distant, nearby);
    }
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
    attribute vec3 barycentric;
    uniform float aspect, spin, tilt, zoom, orbit;
    varying vec3 edges, location, local;
    void main() {
      float c = cos(spin), s = sin(spin);
      vec3 p = vec3(c*position.x+s*position.z,position.y,-s*position.x+c*position.z);
      c = cos(tilt); s = sin(tilt);
      p = vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);
      float depth = 6.0-p.z;
      gl_PointSize = 3.5 + 2.0 * smoothstep(-1.3, 1.3, p.z);
      edges = barycentric;
      location = p;
      local = position;
      gl_Position = vec4(p.x*zoom/aspect,p.y*zoom,depth-1.0,depth);
    }`);
    const fragment = shader(gl, gl.FRAGMENT_SHADER, `
    precision mediump float;
    uniform float pulse, orbit;
    varying vec3 edges, location, local;
    void main() {
      float front = smoothstep(-1.3,1.3,location.z);
      float edge = 1.0-smoothstep(0.0,.035,min(edges.x,min(edges.y,edges.z)));
      float scan = pow(.5+.5*cos(local.y*7.0-pulse),18.0);
      vec3 hue = mix(vec3(.45,.81,1.),vec3(.26,1.,.78),smoothstep(-1.1,1.1,location.y));
      float energy = .012+.54*edge+.17*scan;
      if (orbit > .5 && orbit < 2.5) {
        float track = atan(local.z,local.x);
        float pass = pow(.5+.5*cos(track+(orbit < 1.5 ? -pulse : pulse*.8)),22.0);
        hue = orbit < 1.5 ? vec3(.57,.87,1.) : vec3(1.,.73,.34);
        hue = mix(hue,vec3(1.,1.,.94),pass);
        energy = .36+.64*pass;
      } else if (orbit > 2.5) {
        hue = mix(hue,vec3(.92,1.,.97),scan);
        energy = (.47+.53*scan)*(1.0-smoothstep(.12,.50,length(gl_PointCoord-vec2(.5))));
      }
      gl_FragColor = vec4(hue,energy*(.50+.50*front));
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
    const vertices = [];
    const slices = 16;
    const bands = 8;
    function node(band, column) {
        const pitch = Math.PI * band / bands;
        const yaw = 2 * Math.PI * (column + (band % 2) / 2) / slices;
        return [1.3 * Math.sin(pitch) * Math.cos(yaw), 1.3 * Math.cos(pitch),
            1.3 * Math.sin(pitch) * Math.sin(yaw)];
    }
    function triangle(a, b, c) {
        vertices.push(...a, 1, 0, 0, ...b, 0, 1, 0, ...c, 0, 0, 1);
    }
    for (let band = 0; band < bands; band++) {
        for (let column = 0; column < slices; column++) {
            const a = node(band, column), b = node(band, column + 1);
            const c = node(band + 1, column), d = node(band + 1, column + 1);
            if (band > 0)
                triangle(a, b, c);
            if (band < bands - 1)
                triangle(b, d, c);
        }
    }
    const sphereCount = vertices.length / 6;
    const ringSegments = 96;
    for (let i = 0; i < ringSegments; i++) {
        const angle = Math.PI * 2 * i / ringSegments;
        vertices.push(1.84 * Math.cos(angle), 0, 1.84 * Math.sin(angle), 0, 0, 0);
    }
    const nodeStart = vertices.length / 6;
    for (let band = 1; band < bands; band++) {
        for (let column = 0; column < slices; column++) {
            vertices.push(...node(band, column), 0, 0, 0);
        }
    }
    const nodeCount = vertices.length / 6 - nodeStart;
    const buffer = gl.createBuffer();
    if (!buffer)
        return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    for (const [name, offset] of [["position", 0], ["barycentric", 12]]) {
        const location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 24, offset);
    }
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const uniforms = Object.fromEntries(["aspect", "spin", "tilt", "zoom", "orbit", "pulse"]
        .map(name => [name, gl.getUniformLocation(program, name)]));
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const figure = canvas.closest(".system-figure");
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
        context.uniform1f(uniforms.zoom, 3.2);
        context.uniform1f(uniforms.spin, .32 + time * .46);
        context.uniform1f(uniforms.tilt, .2);
        context.uniform1f(uniforms.pulse, time * 2.9);
        context.uniform1f(uniforms.orbit, 0);
        context.drawArrays(context.TRIANGLES, 0, sphereCount);
        context.uniform1f(uniforms.orbit, 3);
        context.drawArrays(context.POINTS, nodeStart, nodeCount);
        context.uniform1f(uniforms.orbit, 1);
        context.uniform1f(uniforms.tilt, .63 + Math.sin(time * .4) * .21);
        context.drawArrays(context.LINE_LOOP, sphereCount, ringSegments);
        context.uniform1f(uniforms.orbit, 2);
        context.uniform1f(uniforms.spin, time * -.24);
        context.uniform1f(uniforms.tilt, 1.18 + Math.cos(time * .3) * .12);
        context.drawArrays(context.LINE_LOOP, sphereCount, ringSegments);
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
