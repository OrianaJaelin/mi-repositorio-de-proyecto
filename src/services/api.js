// Servicio HTTP para consumir la API local (Next.js)
// Uso: importar las funciones que necesites: getEstaciones(), createEstacion({...}), etc.

const API_BASE = "/api";

async function handleResponse(res) {
  if (!res.ok) {
    // intenta parsear JSON con detalle de error
    const body = await res.json().catch(() => ({}));
    const msg =
      body.error || body.message || res.statusText || "Error desconocido";
    const error = new Error(msg);
    error.status = res.status;
    error.body = body;
    throw error;
  }
  // 204 No Content
  if (res.status === 204) return null;
  return res.json().catch(() => null);
}

function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const opts = Object.assign({ credentials: "same-origin" }, options);
  return fetch(url, opts).then(handleResponse);
}

/* Estaciones */
// Construye query string desde un objeto de filtros
function buildQuery(params = {}) {
  const qp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null || v === '') return;
    qp.append(k, String(v));
  });
  const qs = qp.toString();
  return qs ? `?${qs}` : '';
}

// Estaciones (modificado para aceptar filtros)
export const getEstaciones = (filters = {}) => {
  const qs = buildQuery(filters); // filters: { codigo, nombre, provincia }
  return request(`/estaciones${qs}`, { method: 'GET' });
};

export const updateEstacion = (id, updates) =>
  request(`/estaciones/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
export const deleteEstacion = (id) =>
  request(`/estaciones/${id}`, { method: "DELETE" });

/* Proyectos */
export const getProyectos = () => request("/proyectos", { method: "GET" });
export const getProyecto = (id) =>
  request(`/proyectos/${id}`, { method: "GET" });
export const createProyecto = (data) =>
  request("/proyectos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
export const updateProyecto = (id, updates) =>
  request(`/proyectos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
export const deleteProyecto = (id) =>
  request(`/proyectos/${id}`, { method: "DELETE" });

export default {
  getEstaciones,
  updateEstacion,
  deleteEstacion,
  getProyectos,
  getProyecto,
  createProyecto,
  updateProyecto,
  deleteProyecto,
};

// === FACTURAS (mock localStorage hasta que llegue el backend) ===
const LS_FACTURAS = "facturas";

function readLS() {
  try { return JSON.parse(localStorage.getItem(LS_FACTURAS) || "[]"); }
  catch { return []; }
}
function writeLS(arr) { localStorage.setItem(LS_FACTURAS, JSON.stringify(arr)); }

export async function getFacturas(params = {}) {
  // params: {numero, clienteNombre, estado, fechaDesde, fechaHasta}
  const all = readLS();
  const fil = all.filter(f => {
    if (params.numero && !String(f.numero || "").toLowerCase().includes(String(params.numero).toLowerCase())) return false;
    if (params.clienteNombre && !String(f.clienteNombre || "").toLowerCase().includes(String(params.clienteNombre).toLowerCase())) return false;
    if (params.estado && f.estado !== params.estado) return false;
    if (params.fechaDesde && f.fecha < params.fechaDesde) return false;
    if (params.fechaHasta && f.fecha > params.fechaHasta) return false;
    return true;
  });
  return fil;
}

export async function getFactura(id) {
  const all = readLS();
  return all.find(f => f.id === id) || null;
}

export async function createFactura(payload) {
  const all = readLS();
  const nuevo = { ...payload, id: crypto.randomUUID() };
  all.unshift(nuevo);
  writeLS(all);
  return nuevo;
}

export async function updateFactura(id, payload) {
  const all = readLS();
  const idx = all.findIndex(f => f.id === id);
  if (idx === -1) throw new Error("Factura no encontrada");
  all[idx] = { ...all[idx], ...payload, id };
  writeLS(all);
  return all[idx];
}

export async function deleteFactura(id) {
  const all = readLS().filter(f => f.id !== id);
  writeLS(all);
  return { ok: true };
}

// TODO: cuando llegue el backend DAM, cambia estas funciones a llamadas reales:
//  - GET    /facturas            -> getFacturas(params)
//  - GET    /facturas/:id        -> getFactura(id)
//  - POST   /facturas            -> createFactura(payload)
//  - PUT    /facturas/:id        -> updateFactura(id, payload)
//  - DELETE /facturas/:id        -> deleteFactura(id)
// usando el mismo cliente HTTP que ya tengáis aquí.
