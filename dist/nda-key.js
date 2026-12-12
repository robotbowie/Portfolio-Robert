(() => {
  const dialog = document.querySelector("#nda-dialog");
  const projectTitle = dialog.querySelector("#nda-project");
  const canvas = dialog.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  let frame;

  // The key has an extruded outline and a through-hole. The same mesh is used in every project.
  const radius = 46;
  const centerX = -81;
  const joint = Math.asin(11 / radius);
  const thickness = 13;
  const ring = Array.from({ length: 49 }, (_, index) => {
    const angle = joint + (Math.PI * 2 - 2 * joint) * index / 48;
    return [centerX + Math.cos(angle) * radius, Math.sin(angle) * radius];
  });
  const outline = [...ring, [118, -11], [129, -3], [129, 13], [116, 13],
    [116, 33], [99, 33], [99, 22], [86, 22], [86, 30], [69, 30], [69, 11]];
  const hole = Array.from({ length: 40 }, (_, index) => {
    const angle = -index * Math.PI * 2 / 40;
    return [centerX + Math.cos(angle) * 24, Math.sin(angle) * 24];
  });
  const atDepth = (loop, z) => loop.map(([x, y]) => [x, y, z]);
  const faces = [-1, 1].map(sign => ({
    loops: [atDepth(outline, sign * thickness), atDepth(hole, sign * thickness)],
    normal: [0, 0, sign],
    cap: true,
  }));
  for (const loop of [outline, hole]) {
    for (const [index, [x, y]] of loop.entries()) {
      const [nextX, nextY] = loop[(index + 1) % loop.length];
      const length = Math.hypot(nextX - x, nextY - y);
      faces.push({
        loops: [[[x, y, -thickness], [nextX, nextY, -thickness], [nextX, nextY, thickness], [x, y, thickness]]],
        normal: [(nextY - y) / length, (x - nextX) / length, 0],
      });
    }
  }

  function drawKey(progress) {
    if (!ctx) return;
    const ease = 1 - (1 - progress) ** 3;
    const yaw = -.52 - (1 - ease) * Math.PI * 1.65;
    const tilt = .45 + (1 - ease) * .25;
    const roll = -.28 - (1 - ease) * .22;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const cr = Math.cos(roll), sr = Math.sin(roll);
    const camera = 560;
    const { width, height } = canvas;

    function rotate([x, y, z]) {
      const horizontal = x * cy + z * sy;
      const depth = z * cy - x * sy;
      const vertical = y * ct - depth * st;
      return [horizontal * cr - vertical * sr, horizontal * sr + vertical * cr, y * st + depth * ct];
    }

    function perspective([x, y, z]) {
      const depthScale = camera / (camera - z);
      return [x * depthScale, y * depthScale];
    }

    // Fit the silhouette at each angle so neither end crops during the turn.
    const bounds = faces.slice(0, 2).flatMap(face => face.loops[0].map(point => perspective(rotate(point))));
    const extentX = Math.max(...bounds.map(([x]) => Math.abs(x)));
    const extentY = Math.max(...bounds.map(([, y]) => Math.abs(y)));
    const scale = Math.min(1.85 + ease * .24, width * .43 / extentX, height * .39 / extentY);

    function project(point) {
      const [x, y] = perspective(point);
      return [width / 2 + x * scale, height / 2 + y * scale + (1 - ease) * 16];
    }

    ctx.clearRect(0, 0, width, height);
    const visible = [];
    for (const { loops, normal, cap } of faces) {
      const rotated = loops.map(loop => loop.map(rotate));
      const [x, y, z] = rotated[0][0];
      const [nx, ny, nz] = rotate(normal);
      if (-nx * x - ny * y + nz * (camera - z) <= 0) continue;
      const depth = rotated[0].reduce((sum, vertex) => sum + vertex[2], 0) / rotated[0].length;
      visible.push({ loops: rotated, depth, cap, light: Math.max(0, -.44 * nx - .58 * ny + .69 * nz) });
    }
    visible.sort((a, b) => a.depth - b.depth);
    for (const face of visible) {
      ctx.beginPath();
      for (const loop of face.loops) {
        const [first, ...rest] = loop.map(project);
        ctx.moveTo(...first);
        for (const point of rest) ctx.lineTo(...point);
        ctx.closePath();
      }
      const intensity = face.light;
      if (face.cap) {
        const shine = ctx.createLinearGradient(115, 60, 575, 280);
        shine.addColorStop(0, `hsl(40 90% ${50 + intensity * 31}%)`);
        shine.addColorStop(.36, `hsl(43 94% ${68 + intensity * 24}%)`);
        shine.addColorStop(.66, `hsl(36 85% ${45 + intensity * 23}%)`);
        shine.addColorStop(1, `hsl(41 90% ${59 + intensity * 23}%)`);
        ctx.fillStyle = shine;
        ctx.strokeStyle = "#ffe5b0";
        ctx.lineWidth = 1.8;
      } else {
        ctx.fillStyle = ctx.strokeStyle = `hsl(${28 + intensity * 13} 74% ${26 + intensity * 37}%)`;
        ctx.lineWidth = 1;
      }
      ctx.fill("evenodd");
      ctx.stroke();
    }
  }

  function playKey() {
    cancelAnimationFrame(frame);
    if (!ctx || reducedMotion.matches) {
      drawKey(1);
      return;
    }
    const started = performance.now();
    function render(now) {
      const progress = Math.max(0, Math.min(1, (now - started) / 1650));
      drawKey(progress);
      if (progress < 1) frame = requestAnimationFrame(render);
    }
    drawKey(0);
    frame = requestAnimationFrame(render);
  }

  for (const button of document.querySelectorAll("[data-nda]")) {
    button.addEventListener("click", () => {
      projectTitle.textContent = button.closest(".project-card").querySelector(".case-name").textContent;
      dialog.showModal();
      playKey();
    });
  }
  dialog.addEventListener("close", () => cancelAnimationFrame(frame));
  reducedMotion.addEventListener("change", () => {
    if (dialog.open && reducedMotion.matches) {
      cancelAnimationFrame(frame);
      drawKey(1);
    }
  });
})();
