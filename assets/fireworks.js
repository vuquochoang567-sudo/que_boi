"use strict";

function playFireworks(canvas, duration) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const gold = ["#fff9cd", "#ffd457", "#ffb337"];
  const rose = ["#fff5cf", "#ffada1", "#ff7952"];
  // Mốc nổ theo hành trình của dê, với hai chùm cuối nở gần nhau.
  const bursts = [
    [0.12, "left", gold],
    [0.24, "right", rose],
    [0.33, "top", gold],
    [0.40, "left", rose],
    [0.44, "right", gold],
    [0.64, "top", rose],
    [0.74, "left", gold],
    [0.81, "right", gold],
  ].map(([time, side, colors]) => {
    const sparks = Array.from({ length: 66 }, (_, i) => {
      const angle = i * 2.4 + Math.random() * .07;
      const speed = (i % 2 ? .95 : .63) * (.8 + Math.random() * .24);
      return {
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        color: colors[i % colors.length],
        life: .74 + Math.random() * .44,
      };
    });
    return { time, side, sparks };
  });

  function glow(x, y, size, color) {
    const light = ctx.createRadialGradient(x, y, 0, x, y, size);
    light.addColorStop(0, color);
    light.addColorStop(1, "rgba(255,150,35,0)");
    ctx.fillStyle = light;
    ctx.fillRect(x - size, y - size, size * 2, size * 2);
  }

  function paint({ side, sparks }, age, w, h) {
    const wide = w > 1.4 * h;
    const top = side === "top";
    const direction = side === "left" ? -1 : 1;
    const x = w * (top ? .5 : .5 + direction * (wide ? .285 : .31));
    const y = h * (top ? (w < .75 * h ? .135 : .086) : wide ? .36 : .54);
    const radius = top ? Math.min(.21 * w, .7 * y)
      : wide ? Math.min(.15 * w, .205 * h) : Math.min(.225 * w, .126 * h);
    const size = Math.max(1.1, radius / 80);

    if (age < 0) {
      // Vệt sáng đi lên, giảm tốc trước khi nở. Chùm ở trên không bay qua chữ.
      if (top) return;
      const t = -age / .39;
      const px = x + direction * radius * .38 * t;
      const py = y + (.76 * h - y) * t * t;
      const tail = ctx.createLinearGradient(px, py, px, py + radius * .55);
      tail.addColorStop(0, "#fffcdc");
      tail.addColorStop(1, "rgba(255,179,55,0)");
      ctx.strokeStyle = tail;
      ctx.lineWidth = 1.6 * size;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + direction * radius * .11, py + radius * .55);
      ctx.stroke();
      glow(px, py, size * 6, "#ffe284");
      return;
    }

    // Sức cản làm tia sáng chậm dần, trọng lực kéo các tàn lửa xuống.
    const distance = 1 - Math.exp(-3.6 * age);
    const trailAge = Math.max(0, age - .14);
    const trail = 1 - Math.exp(-3.6 * trailAge);
    const drop = radius * .32;
    ctx.globalAlpha = Math.max(0, 1 - age * 2.8);
    if (age < .36) glow(x, y, radius * (.25 + age), "#fff8ae");
    for (const spark of sparks) {
      if (age >= spark.life) continue;
      const dx = radius * spark.dx, dy = radius * spark.dy;
      const px = x + dx * distance, py = y + dy * distance + drop * age ** 2;
      const brightness = Math.min(1, (spark.life - age) * 2.1);
      ctx.globalAlpha = brightness;
      ctx.beginPath();
      ctx.moveTo(x + dx * trail, y + dy * trail + drop * trailAge ** 2);
      ctx.lineTo(px, py);
      ctx.lineWidth = size * 1.35;
      ctx.strokeStyle = spark.color;
      ctx.stroke();
      ctx.globalAlpha = brightness * .23;
      ctx.lineWidth = size * 4;
      ctx.stroke();
      ctx.globalAlpha = brightness;
      ctx.fillStyle = "#ffffdd";
      ctx.beginPath();
      ctx.arc(px, py, size * spark.life, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  let frame;
  const start = performance.now();
  function animate(now) {
    const elapsed = now - start;
    if (elapsed >= duration) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const scale = Math.min(window.devicePixelRatio, 2);
    if (canvas.width !== Math.round(w * scale) || canvas.height !== Math.round(h * scale)) {
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.lineCap = "round";
    }
    ctx.clearRect(0, 0, w, h);
    for (const burst of bursts) {
      const age = (elapsed - duration * burst.time) / 1000;
      if (age >= -.39 && age < 1.18) paint(burst, age, w, h);
    }
    frame = requestAnimationFrame(animate);
  }
  frame = requestAnimationFrame(animate);
  return () => cancelAnimationFrame(frame);
}
