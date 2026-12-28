import { readMapImage, imageBackground } from './map-image.js?v=grid-fit-1';
import { detect, fitSpan } from './grid-fit.js';
import { gridPreview } from './grid-preview.js';

async function prepare(src) {
  const img = new Image();
  img.src = src;
  await img.decode();
  return { img, gridFit: detect(img) };
}
export function initMapImage({ getState, apply, toast, readImage = readMapImage, prepareImage = prepare }) {
  const root = document,
    $ = (s) => root.querySelector(s),
    dialog = $('#map-image-dialog');
  const status = $('#map-image-status'),
    save = $('#map-image-apply'),
    panel = $('#calibration');
  const columns = $('#map-image-columns'),
    count = $('#fit-count'),
    lines = $('#fit-lines'),
    grid = $('#map-image-grid');
  const fields = { cell: $('#fit-cell'), x: $('#fit-x'), y: $('#fit-y') };
  let pending,
    context,
    request = 0,
    fit,
    initial,
    suggestion,
    countEdited = false,
    busy = false;
  const preview = gridPreview($('#map-image-preview'), measure);
  const rounded = (n) => Number(n.toFixed(6));
  function render() {
    $('#open-map-image').textContent = getState().background ? 'Kartenbild ändern' : 'Bild als Spielfeld';
  }
  function result() {
    return imageBackground(pending, Math.min(100, pending.w / fit.cell), grid.checked, {
      x: fit.x / fit.cell,
      y: fit.y / fit.cell,
    });
  }
  function invalid(message) {
    status.textContent = message;
    save.disabled = true;
    preview.display(null, false);
  }
  function update(next, label, source) {
    const { cell, x, y } = next;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return invalid('Bitte den Versatz in Pixeln eingeben.');
    if (!Number.isFinite(cell) || cell <= 0 || pending.w / cell < 1 || pending.w / cell > 100 + 1e-9)
      return invalid('Die Bildbreite muss zwischen 1 und 100 Feldern liegen.');
    // Equivalent offsets a whole cell apart produce the same grid.
    const phase = (v) => (v >= 0 && v < cell ? v : ((v % cell) + cell) % cell);
    fit = { cell, x: phase(x), y: phase(y) };
    for (const [key, input] of Object.entries(fields)) if (input !== source) input.value = rounded(fit[key]);
    if (source !== columns) columns.value = rounded(pending.w / cell);
    try {
      result();
    } catch (error) {
      return invalid(error.message);
    }
    status.textContent = `${label} · ${rounded(cell)} px/Feld`;
    save.disabled = busy;
    preview.display(fit, lines.checked);
  }
  function choose(next, label) {
    preview.clear();
    countEdited = false;
    count.value = 1;
    update(next, label);
  }
  function measure(points) {
    if (points.length === 1) return invalid('Jetzt die zweite Kreuzung auf derselben Linie markieren.');
    try {
      const autoCount = suggestion && !countEdited;
      if (autoCount) {
        const [a, b] = points;
        const span = Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
        count.value = Math.max(1, Math.round(span / suggestion.cell));
      }
      const measured = fitSpan(...points, Number(count.value));
      const width = pending.w / measured.cell;
      if (width > 100 + 1e-9)
        return invalid(`Das ergibt rund ${Math.round(width)} Felder Breite (maximal 100). Bei benachbarten Kreuzungen „Felder dazwischen“ auf 1 setzen oder eine längere Strecke messen.`);
      update(measured, autoCount ? `Gemessen · Vorschlag für „Felder dazwischen“: ${count.value}` : 'Gemessen');
    } catch (error) {
      invalid(error.message);
    }
  }
  count.oninput = () => {
    countEdited = true;
    preview.measure();
  };
  function manual(next, source) {
    preview.clear();
    if (!Number.isInteger(Number(count.value)) || Number(count.value) < 1) count.value = 1;
    update(next, 'Manuell eingestellt', source);
  }
  columns.oninput = () => manual({ ...fit, cell: pending.w / Number(columns.value) }, columns);
  for (const [key, input] of Object.entries(fields))
    input.oninput = () => {
      manual({ ...fit, [key]: input.valueAsNumber }, input);
    };
  $('#fit-reset').onclick = () => choose(initial, 'Ausgangswerte');
  $('#fit-auto').onclick = () => choose(suggestion, 'Auto-Vorschlag');
  $('#fit-in').onclick = () => preview.magnify(1.5);
  $('#fit-out').onclick = () => preview.magnify(1 / 1.5);
  $('#fit-home').onclick = () => preview.magnify(0);
  lines.onchange = () => preview.display(save.disabled ? null : fit, lines.checked);
  async function load(source, saved) {
    const current = ++request;
    busy = true;
    save.disabled = true;
    panel.hidden = true;
    status.textContent = 'Bild wird vorbereitet …';
    try {
      const data = await source;
      if (current !== request || !dialog.open) return;
      const { img, gridFit } = await prepareImage(data.src);
      if (current !== request || !dialog.open) return;
      const w = img.naturalWidth,
        h = img.naturalHeight;
      const cell = saved ? (w * 50) / data.w : Math.max(w / 100, Math.min(w, h, Math.max(w / 20, h / 14)));
      initial = { cell, x: saved ? (-data.x * cell) / 50 : 0, y: saved ? (-data.y * cell) / 50 : 0 };
      suggestion = gridFit;
      if (suggestion && (w / suggestion.cell > 100 || h / suggestion.cell > 154)) suggestion = null;
      $('#fit-auto').disabled = !suggestion;
      pending = { name: data.name, src: data.src, w, h };
      $('#map-image-name').textContent = data.name;
      grid.checked = data.showGrid ?? grid.checked;
      lines.checked = true;
      preview.load(img);
      panel.hidden = false;
      busy = false;
      fit = initial;
      if (saved) choose(initial, 'Gespeichertes Raster');
      else if (suggestion) choose(suggestion, 'Auto-Vorschlag – bitte Prüflinien vergleichen');
      else choose(initial, 'Kein sicheres Raster erkannt – Breite wählen oder zwei Punkte markieren');
    } catch (error) {
      if (current !== request) return;
      busy = false;
      pending = null;
      $('#map-image-name').textContent = '';
      status.textContent = error.message || 'Bild nicht lesbar.';
    }
  }
  $('#open-map-image').onclick = () => {
    const state = getState();
    context = state.id;
    pending = null;
    panel.hidden = true;
    $('#map-image-file').value = '';
    status.textContent = '';
    $('#map-image-name').textContent = 'Noch kein Bild ausgewählt.';
    grid.checked = true;
    save.disabled = true;
    $('#map-image-remove').hidden = !state.background;
    dialog.showModal();
    if (state.background) load(state.background, true);
  };
  $('#map-image-file').onchange = (e) => {
    const file = e.target.files[0];
    if (file) return load(readImage(file), false);
  };
  $('#map-image-form').onsubmit = (e) => {
    e.preventDefault();
    if (!pending || save.disabled || busy) return;
    try {
      if (getState().id !== context)
        throw Error('Der bearbeitete Kampf hat sich geändert. Bitte den Dialog erneut öffnen.');
      apply(result());
      dialog.close();
      toast('Kartenbild übernommen. Mit Rückgängig zurück.');
    } catch (error) {
      status.textContent = error.message;
      status.scrollIntoView?.({ block: 'nearest' });
    }
  };
  $('#map-image-remove').onclick = () => {
    try {
      if (getState().id !== context) throw Error('Bitte den Dialog erneut öffnen.');
      apply(undefined);
      dialog.close();
      toast('Kartenbild entfernt. Figuren und Zeichnungen bleiben erhalten.');
    } catch (error) {
      status.textContent = error.message;
    }
  };
  dialog.addEventListener('close', () => {
    request++;
    pending = null;
    preview.load(null);
    panel.hidden = true;
  });
  return { render };
}
