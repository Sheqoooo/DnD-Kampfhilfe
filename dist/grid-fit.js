const phase = (v, cell) => {
  const p = ((v % cell) + cell) % cell;
  return Math.min(p, cell - p) < 0.001 ? 0 : p;
};
export function fitSpan(a, b, fields) {
  if (!Number.isInteger(fields) || fields < 1) throw Error('Bitte die ganze Anzahl der Felder angeben.');
  const dx = Math.abs(b.x - a.x),
    dy = Math.abs(b.y - a.y),
    span = Math.max(dx, dy);
  const cell = span / fields;
  if (cell < 2) throw Error('Punkte zu nah beieinander. Einen längeren Abschnitt wählen.');
  if (Math.min(dx, dy) > Math.max(3, Math.min(span * 0.06, cell * 0.4)))
    throw Error('Beide Punkte müssen auf derselben waagerechten oder senkrechten Linie liegen.');
  return {
    cell,
    x: phase(a.x, cell),
    y: phase(a.y, cell),
  };
}
function axis(profile) {
  const n = profile.length,
    contrast = new Float64Array(n);
  let energy = 0;
  for (let i = 4; i < n - 4; i++) {
    const left = (profile[i - 4] + profile[i - 3]) / 2,
      right = (profile[i + 4] + profile[i + 3]) / 2;
    const a = profile[i] - left,
      b = profile[i] - right;
    contrast[i] = a * b > 0 ? Math.sign(a) * Math.min(Math.abs(a), Math.abs(b)) : 0;
    energy += contrast[i] ** 2;
  }
  const cutoff = Math.max(2, Math.sqrt(energy / n) * 1.45);
  let best;
  for (const sign of [-1, 1]) {
    const peaks = [];
    for (let i = 4; i < n - 4; i++) {
      const v = contrast[i] * sign;
      if (v < cutoff || v <= sign * contrast[i - 1] || v < sign * contrast[i + 1]) continue;
      let weight = 0,
        moment = 0;
      for (let j = i - 2; j <= i + 2; j++) {
        let w = Math.max(0, contrast[j] * sign);
        moment += w * (j + 0.5);
        weight += w;
      }
      peaks.push({
        at: moment / weight,
        power: v,
      });
    }
    if (peaks.length < 5) continue;
    const strongest = peaks
      .sort((a, b) => b.power - a.power)
      .slice(0, 160)
      .sort((a, b) => a.at - b.at);
    for (let i = 0; i < strongest.length - 4; i++) {
      for (let j = i + 4; j < Math.min(i + 22, strongest.length); j++) {
        const base = strongest[i].at;
        for (let k = 4; k <= Math.min(16, j - i + 3); k++) {
          const step = (strongest[j].at - base) / k;
          if (step < 12 || step > n / 4) continue;
          let hits = 0,
            score = 0,
            sx = 0,
            sy = 0,
            sxx = 0,
            sxy = 0,
            previous = -Infinity;
          const tol = Math.min(1.6, step * 0.055);
          for (const p of strongest) {
            const x = Math.round((p.at - base) / step),
              err = Math.abs(base + x * step - p.at);
            if (err > tol || x === previous) continue;
            previous = x;
            hits++;
            sx += x;
            sy += p.at;
            sxx += x * x;
            sxy += x * p.at;
            score += Math.min(p.power / cutoff, 4) * (1 - (0.4 * err) / tol);
          }
          const expected = Math.min(160, n / step);
          if (hits < 5 || hits < expected * 0.64) continue;
          score *= Math.min(1, hits / expected);
          if (best && score <= best.score) continue;
          const refined = (hits * sxy - sx * sy) / (hits * sxx - sx * sx);
          best = {
            step: refined,
            origin: (sy - refined * sx) / hits,
            score,
          };
        }
      }
    }
  }
  return best;
}
export function fromProfiles(horizontal, vertical) {
  const a = axis(horizontal),
    b = axis(vertical);
  if (!a || !b || Math.abs(a.step - b.step) > 0.15 + Math.min(a.step, b.step) * 0.002) return;
  const mean = (a.step + b.step) / 2;
  const cell =
    (Math.abs(mean - Math.round(mean)) * Math.max(horizontal.length, vertical.length)) / mean < 0.3
      ? Math.round(mean)
      : mean;
  const offset = (v, n) => {
    const value = phase(v.origin + Math.round((n / 2 - v.origin) / v.step) * v.step, cell);
    return Math.min(value, cell - value) < 0.3 ? 0 : value;
  };
  return {
    cell,
    x: offset(a, horizontal.length),
    y: offset(b, vertical.length),
  };
}
export function detect(img) {
  function profile(cols) {
    const canvas = document.createElement('canvas'),
      n = cols ? img.naturalWidth : img.naturalHeight;
    const depth = Math.min(256, cols ? img.naturalHeight : img.naturalWidth);
    canvas.width = cols ? n : depth;
    canvas.height = cols ? depth : n;
    const ctx = canvas.getContext('2d', {
      alpha: false,
    });
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height),
      profile = new Float64Array(n);
    for (let y = 0, i = 0; y < canvas.height; y++)
      for (let x = 0; x < canvas.width; x++, i += 4)
        profile[cols ? x : y] += (data[i] + 2 * data[i + 1] + data[i + 2]) / (4 * depth);
    canvas.width = 0;
    return profile;
  }
  return fromProfiles(profile(true), profile(false));
}
