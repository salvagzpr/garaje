/**
 * Garaje: une la hoja de cálculo privada con la aplicación (página en GitHub).
 * Script vinculado a la hoja: solo puede tocar esa hoja (permiso spreadsheets.currentonly).
 * POST con la clave personal: leer y guardar. GET no devuelve ningún dato.
 */
const PAGINA = 'https://salvagzpr.github.io/garaje/';
const HOJAS = {
  vehiculos: ['Vehículos', { id: 'ID', n: 'Nombre', mat: 'Matrícula', km: 'Kilómetros', kmf: 'Fecha de los kilómetros', mot: 'Motor', col: 'Color', fm: 'Matriculación', fc: 'Compra', kmc: 'Kilómetros al comprar', tit: 'Titular', vin: 'Bastidor', neu: 'Neumáticos', nota: 'Notas', alta: 'Fecha de alta' }],
  revisiones: ['Revisiones', { id: 'ID', v: 'Vehículo', pz: 'Pieza', q: 'Qué se ha hecho', f: 'Fecha', km: 'Kilómetros', eu: 'Coste (€)', ta: 'Taller o estación', res: 'Resultado de la ITV', nota: 'Notas', alta: 'Fecha de alta' }],
  avisos: ['Avisos', { id: 'ID', v: 'Vehículo', pz: 'Pieza', q: 'Qué hay que hacer', f: 'Antes de', km: 'A los kilómetros', rep: 'Repetir cada (meses)', repkm: 'Repetir cada (km)', urg: 'Urgente', est: 'Fecha estimada', hecho: 'Hecho el', nota: 'Notas', alta: 'Fecha de alta' }],
  seguros: ['Seguros', { id: 'ID', v: 'Vehículo', cia: 'Compañía', mod: 'Modalidad', ini: 'Empieza', fin: 'Vence', eu: 'Precio (€)', pol: 'Póliza', tit: 'Titular', tel: 'Teléfono', inc: 'Qué incluye', nota: 'Notas', alta: 'Fecha de alta' }],
  compras: ['Compras', { id: 'ID', v: 'Vehículo', pz: 'Pieza', q: 'Producto', ref: 'Marca y referencia', ti: 'Tienda', ped: 'Pedido', f: 'Fecha de compra', uds: 'Unidades', eu: 'Coste (€)', est: 'Estado', fpu: 'Puesto el', nota: 'Notas', alta: 'Fecha de alta' }],
  partes: ['Partes', { id: 'ID', v: 'Vehículo', tipo: 'Tipo', q: 'Qué ha pasado', f: 'Fecha', lug: 'Lugar', cia: 'Compañía', ref: 'Número de parte', con: 'Vehículo o compañía contraria', dan: 'Daños', est: 'Estado', nov: 'Novedades', eu: 'Indemnización (€)', nota: 'Notas', alta: 'Fecha de alta' }],
  multas: ['Multas', { id: 'ID', v: 'Vehículo', q: 'Motivo', f: 'Fecha', lug: 'Lugar', org: 'Organismo', ref: 'Expediente', eu: 'Importe (€)', red: 'Importe con descuento (€)', lim: 'Último día con descuento', pun: 'Puntos', est: 'Estado', fpa: 'Pagada el', nota: 'Notas', alta: 'Fecha de alta' }]
};

/** Se ejecuta a mano al instalar: crea las pestañas y la clave. No borra nada. */
function preparar() {
  const l = SpreadsheetApp.getActive(), p = PropertiesService.getScriptProperties();
  Object.keys(HOJAS).forEach((x, n) => {
    const nom = HOJAS[x][0], ti = Object.values(HOJAS[x][1]); if (l.getSheetByName(nom)) return;
    const h = l.insertSheet(nom, n); h.getRange(1, 1, 1, ti.length).setValues([ti]).setFontWeight('bold');
    h.getRange(1, 1, h.getMaxRows(), ti.length).setNumberFormat('@').setVerticalAlignment('top'); h.setFrozenRows(1);
  });
  if (!p.getProperty('CLAVE')) p.setProperty('CLAVE', (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ''));
}
/** Si se pierde el enlace personal: ejecutar esta función y copiarlo del registro de ejecución. */
function verEnlace() {
  const p = PropertiesService.getScriptProperties(), u = p.getProperty('URL');
  console.log(u ? PAGINA + '#enlace=' + encodeURIComponent(u + '|' + p.getProperty('CLAVE')) : 'Falta guardar la dirección del script (propiedad URL).');
}

const hoja_ = n => SpreadsheetApp.getActive().getSheetByName(n), IDOK = /^[\w-]{1,60}$/;
/** Posición de cada campo según la cabecera: las columnas se pueden mover, no renombrar. */
function pos_(h, C) { const c = h.getRange(1, 1, 1, h.getLastColumn()).getDisplayValues()[0], r = {}; Object.keys(C).forEach(k => { const i = c.indexOf(C[k]); if (i < 0) throw new Error('Falta la columna ' + C[k]); r[k] = i; }); return r; }
function lee_(x) {
  const C = HOJAS[x][1], h = hoja_(HOJAS[x][0]), n = h.getLastRow() - 1; if (n < 1) return [];
  const p = pos_(h, C);
  return h.getRange(2, 1, n, h.getLastColumn()).getDisplayValues().filter(f => IDOK.test(f[p.id])).map(f => { const d = {}; Object.keys(C).forEach(k => { const v = f[p[k]].replace(/^'(?=[=+\-@'])/, ''); if (v !== '') d[k] = v; }); return d; });
}
const seguro_ = v => { v = String(v === undefined || v === null ? '' : v).slice(0, 20000); return /^[=+\-@']/.test(v) ? "'" + v : v; };
function lote_(x, cs) {
  const C = HOJAS[x][1], h = hoja_(HOJAS[x][0]), p = pos_(h, C), n = h.getLastRow() - 1, ids = n < 1 ? [] : h.getRange(2, p.id + 1, n, 1).getDisplayValues().map(f => f[0]);
  cs.filter(c => IDOK.test(c.id) && c.d).forEach(c => {
    let i = ids.indexOf(String(c.id)); if (i < 0) { i = ids.length; ids.push(String(c.id)); if (i + 2 > h.getMaxRows()) h.insertRowsAfter(h.getMaxRows(), 50); }
    const r = h.getRange(i + 2, 1, 1, h.getLastColumn()), f = r.getValues()[0];
    Object.keys(C).forEach(k => f[p[k]] = seguro_(k === 'id' ? c.id : c.d[k])); r.setNumberFormat('@').setValues([f]);
  });
  cs.filter(c => c.d === null).map(c => ids.indexOf(String(c.id))).filter(i => i >= 0).sort((a, b) => b - a).forEach(i => h.deleteRow(i + 2));
}

// ---------- Entradas ----------
function igual_(a, b) { a = String(a || ''); if (!b || a.length !== b.length) return false; let r = 0; for (let i = 0; i < b.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
const dice_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
function doGet() { return dice_({ ok: true, app: 'garaje' }); }
function doPost(e) {
  let q; try { q = JSON.parse(e.postData.contents); } catch (x) { return dice_({ ok: false, error: 'petición no válida' }); }
  if (!q || !igual_(q.k, PropertiesService.getScriptProperties().getProperty('CLAVE'))) return dice_({ ok: false, error: 'clave' });
  const c = LockService.getScriptLock(); if (!c.tryLock(20000)) return dice_({ ok: false, error: 'ocupado' });
  try {
    if (q.op === 'todo') { const r = {}; Object.keys(HOJAS).forEach(h => r[h] = lee_(h)); return dice_({ ok: true, r }); }
    if (q.op === 'lote') { if (!HOJAS.hasOwnProperty(q.h)) throw new Error('hoja desconocida'); lote_(q.h, q.c.slice(0, 60)); SpreadsheetApp.flush(); return dice_({ ok: true }); }
    return dice_({ ok: false, error: 'operación desconocida' });
  } catch (x) { return dice_({ ok: false, error: String(x.message || x) }); } finally { c.releaseLock(); }
}
