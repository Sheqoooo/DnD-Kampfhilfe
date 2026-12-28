// Keep measurements in image pixels, independent of preview size and zoom.
export function gridPreview(canvas, measure) {
  let image,
    fit,
    points = [],
    zoom = 1,
    dx = 0,
    dy = 0,
    drag,
    lines = true;
  function frame() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    const scale = zoom * Math.min(w / image.naturalWidth, h / image.naturalHeight);
    const width = image.naturalWidth * scale,
      height = image.naturalHeight * scale;
    const limit = (v, n) => Math.max(-n / 2, Math.min(n / 2, v));
    dx = limit(dx, width);
    dy = limit(dy, height);
    return { w, h, scale, x: (w - width) / 2 + dx, y: (h - height) / 2 + dy, width, height };
  }
  function draw() {
    if (!image || !canvas.clientWidth || !canvas.clientHeight) return;
    const { w, h, x, y, width, height, scale } = frame(),
      ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    const c = canvas.getContext('2d');
    c.scale(ratio, ratio);
    c.translate(x, y);
    c.drawImage(image, 0, 0, width, height);
    if (fit && lines) {
      const step = fit.cell * scale;
      c.beginPath();
      for (let i = fit.x * scale; i <= width; i += step) {
        c.moveTo(i, 0);
        c.lineTo(i, height);
      }
      for (let i = fit.y * scale; i <= height; i += step) {
        c.moveTo(0, i);
        c.lineTo(width, i);
      }
      c.strokeStyle = '#03282588';
      c.lineWidth = 2.5;
      c.stroke();
      c.strokeStyle = '#50fff4cc';
      c.lineWidth = 1;
      c.stroke();
    }
    c.beginPath();
    for (const p of points) c.lineTo(p.x * scale, p.y * scale);
    for (const p of points) {
      c.moveTo(p.x * scale + 7, p.y * scale);
      c.arc(p.x * scale, p.y * scale, 7, 0, Math.PI * 2);
    }
    c.strokeStyle = '#291500';
    c.lineWidth = 4;
    c.stroke();
    c.strokeStyle = '#ffcb39';
    c.lineWidth = 2;
    c.stroke();
  }
  function magnify(factor, px = 0, py = 0) {
    const next = Math.max(1, Math.min(16, zoom * factor));
    dx = px + ((dx - px) * next) / zoom;
    dy = py + ((dy - py) * next) / zoom;
    zoom = next;
    if (zoom === 1) dx = dy = 0;
    draw();
  }
  canvas.onwheel = (e) => {
    e.preventDefault();
    magnify(
      e.deltaY < 0 ? 1.25 : 0.8,
      e.offsetX - canvas.clientWidth / 2,
      e.offsetY - canvas.clientHeight / 2,
    );
  };
  function position(e) {
    const r = canvas.getBoundingClientRect(),
      f = frame();
    return { x: (e.clientX - r.left - f.x) / f.scale, y: (e.clientY - r.top - f.y) / f.scale };
  }
  canvas.onpointerdown = (e) => {
    if (!image || drag || e.button !== 0) return;
    const p = position(e),
      scale = frame().scale;
    const index = points.findIndex((q) => Math.hypot(q.x - p.x, q.y - p.y) * scale < 12);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx, dy, index };
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return;
    const x = e.clientX - drag.x,
      y = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(x, y) < 3) return;
    drag.moved = true;
    if (drag.index < 0) {
      dx = drag.dx + x;
      dy = drag.dy + y;
      draw();
      return;
    }
    const p = position(e);
    points[drag.index] = {
      x: Math.max(0, Math.min(image.naturalWidth, p.x)),
      y: Math.max(0, Math.min(image.naturalHeight, p.y)),
    };
    measure(points);
  };
  canvas.onpointerup = (e) => {
    if (drag?.id !== e.pointerId) return;
    const click = !drag.moved && drag.index < 0;
    drag = null;
    if (!click) return;
    const p = position(e);
    if (p.x < 0 || p.y < 0 || p.x > image.naturalWidth || p.y > image.naturalHeight) return;
    points = points.length === 1 ? [points[0], p] : [p];
    measure(points);
  };
  canvas.onpointercancel = () => {
    drag = null;
  };
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(draw).observe(canvas);
  return {
    load(img) {
      image = img;
      points = [];
      drag = null;
      fit = null;
      zoom = 1;
      dx = dy = 0;
    },
    display(grid, show) {
      fit = grid;
      lines = show;
      draw();
    },
    clear() {
      points = [];
    },
    measure() {
      if (points.length) measure(points);
    },
    magnify,
  };
}
