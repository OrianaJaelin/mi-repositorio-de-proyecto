#!/usr/bin/env bash
set -euo pipefail

FACT_DIR="/Users/g3/Desktop/TFG/gestion-proyectos-ciete-front/src/components/pages/Facturas"

echo "➤ Creando carpeta destino: $FACT_DIR"
mkdir -p "$FACT_DIR"

create_if_missing () {
  local filepath="$1"
  local content="$2"
  if [ -e "$filepath" ]; then
    echo "• Existe, no se modifica: $filepath"
  else
    echo "• Creando: $filepath"
    printf "%s" "$content" > "$filepath"
  fi
}

FACTURAS_CSS='
.facturas-container { padding: 1rem; }
.facturas-actions { display: flex; gap: .5rem; margin: .75rem 0; }
.facturas-table { width: 100%; border-collapse: collapse; }
.facturas-table th, .facturas-table td { padding: .5rem .75rem; border-bottom: 1px solid #ddd; text-align: left; }
.badge { display: inline-block; padding: .15rem .5rem; border-radius: .375rem; font-size: .85rem; background: #eee; }
'

FACTURAS_JSX='
import React from "react";
import "./Facturas.css";
import { Link } from "react-router-dom";

const Facturas = () => {
  // TODO: sustituir mock por datos reales desde API
  const data = [
    { id: "FAC-001", numero: "FAC-2025-001", cliente: "Cliente Demo", fecha: "2025-11-01", estado: "borrador", total: 121.00 },
    { id: "FAC-002", numero: "FAC-2025-002", cliente: "Acme S.A.",     fecha: "2025-11-02", estado: "emitida",  total: 242.00 },
  ];

  return (
    <div className="facturas-container">
      <h2>Gestión de Facturas</h2>

      <div className="facturas-actions">
        <Link to="/facturas/nueva">➕ Nueva factura</Link>
      </div>

      <table className="facturas-table">
        <thead>
          <tr>
            <th>Nº</th>
            <th>Cliente</th>
            <th>Fecha</th>
            <th>Estado</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data.map(f => (
            <tr key={f.id}>
              <td>{f.numero}</td>
              <td>{f.cliente}</td>
              <td>{f.fecha}</td>
              <td><span className="badge">{f.estado}</span></td>
              <td>{f.total.toFixed(2)} €</td>
              <td>
                <Link to={`/facturas/${f.id}`}>Ver</Link>{" "}
                <Link to={`/facturas/${f.id}/editar`}>Editar</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Facturas;
'

FACTURA_FORM_JSX='
import React, { useState, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

const IVA_OPCIONES = [0, 4, 10, 21];

const FacturaForm = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // si existe, es edición

  const [form, setForm] = useState({
    numero: "",
    fecha: new Date().toISOString().slice(0, 10),
    clienteId: "",
    clienteNombre: "",
    lineas: [
      { id: crypto.randomUUID(), descripcion: "", cantidad: 1, precioUnitario: 0, iva: 21, descuentoPct: 0 }
    ],
    notas: ""
  });

  const totales = useMemo(() => {
    let base = 0, ivaTotal = 0;
    for (const l of form.lineas) {
      const cantidad = Number(l.cantidad || 0);
      const precio   = Number(l.precioUnitario || 0);
      const iva      = Number(l.iva || 0);
      const desc     = Number(l.descuentoPct || 0);
      const importe = cantidad * precio;
      const importeConDesc = importe * (1 - (desc / 100));
      const ivaLinea = importeConDesc * (iva / 100);
      base += importeConDesc; ivaTotal += ivaLinea;
    }
    return { baseImponible: base, ivaTotal, total: base + ivaTotal };
  }, [form.lineas]);

  const onLineaChange = (idLinea, campo, valor) => {
    setForm(prev => ({
      ...prev,
      lineas: prev.lineas.map(l => l.id === idLinea ? { ...l, [campo]: valor } : l)
    }));
  };

  const addLinea = () => {
    setForm(prev => ({
      ...prev,
      lineas: [...prev.lineas, { id: crypto.randomUUID(), descripcion: "", cantidad: 1, precioUnitario: 0, iva: 21, descuentoPct: 0 }]
    }));
  };

  const removeLinea = (idLinea) => {
    setForm(prev => ({ ...prev, lineas: prev.lineas.filter(l => l.id !== idLinea) }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    // TODO: llamar a API create/update
    navigate("/facturas");
  };

  return (
    <div className="facturas-container">
      <h2>{id ? "Editar factura" : "Nueva factura"}</h2>

      <form onSubmit={onSubmit}>
        <div style={{ display: "grid", gap: ".5rem", gridTemplateColumns: "repeat(2, minmax(0,1fr))", marginBottom: "1rem" }}>
          <label>
            Nº
            <input value={form.numero} onChange={(e) => setForm({ ...form, numero: e.target.value })} placeholder="Auto o manual" />
          </label>
          <label>
            Fecha
            <input type="date" value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} />
          </label>
          <label>
            Cliente (ID)
            <input value={form.clienteId} onChange={(e) => setForm({ ...form, clienteId: e.target.value })} />
          </label>
          <label>
            Cliente (Nombre)
            <input value={form.clienteNombre} onChange={(e) => setForm({ ...form, clienteNombre: e.target.value })} />
          </label>
        </div>

        <h3>Líneas</h3>
        <div style={{ display: "grid", gap: ".5rem" }}>
          {form.lineas.map((l) => (
            <div key={l.id} style={{ display: "grid", gap: ".5rem", gridTemplateColumns: "2fr repeat(4, 1fr) 80px" }}>
              <input placeholder="Descripción" value={l.descripcion} onChange={(e) => onLineaChange(l.id, "descripcion", e.target.value)} />
              <input type="number" min="0" step="1" placeholder="Cantidad" value={l.cantidad} onChange={(e) => onLineaChange(l.id, "cantidad", Number(e.target.value))} />
              <input type="number" min="0" step="0.01" placeholder="Precio" value={l.precioUnitario} onChange={(e) => onLineaChange(l.id, "precioUnitario", Number(e.target.value))} />
              <select value={l.iva} onChange={(e) => onLineaChange(l.id, "iva", Number(e.target.value))}>
                {IVA_OPCIONES.map(v => <option key={v} value={v}>{v}%</option>)}
              </select>
              <input type="number" min="0" max="100" step="1" placeholder="Desc. %" value={l.descuentoPct} onChange={(e) => onLineaChange(l.id, "descuentoPct", Number(e.target.value))} />
              <button type="button" onClick={() => removeLinea(l.id)}>Eliminar</button>
            </div>
          ))}
        </div>

        <button type="button" onClick={addLinea} style={{ marginTop: ".5rem" }}>➕ Añadir línea</button>

        <div style={{ marginTop: "1rem" }}>
          <strong>Base imponible:</strong> {totales.baseImponible.toFixed(2)} € |
          <strong> IVA:</strong> {totales.ivaTotal.toFixed(2)} € |
          <strong> Total:</strong> {totales.total.toFixed(2)} €
        </div>

        <div style={{ marginTop: "1rem" }}>
          <label>
            Notas
            <textarea rows={3} value={form.notas} onChange={(e) => setForm({ ...form, notas: e.target.value })} />
          </label>
        </div>

        <div style={{ marginTop: "1rem", display: "flex", gap: ".5rem" }}>
          <button type="submit">Guardar</button>
          <button type="button" onClick={() => navigate("/facturas")}>Cancelar</button>
        </div>
      </form>
    </div>
  );
};

export default FacturaForm;
'

FACTURA_DETALLE_JSX='
import React from "react";
import { useParams, Link } from "react-router-dom";
import "./Facturas.css";

const FacturaDetalle = () => {
  const { id } = useParams();

  // TODO: fetch real desde API
  const factura = {
    id,
    numero: "FAC-2025-001",
    clienteNombre: "Cliente Demo",
    fecha: "2025-11-01",
    estado: "borrador",
    totales: { baseImponible: 100, ivaTotal: 21, total: 121 },
  };

  return (
    <div className="facturas-container">
      <h2>Factura {factura.numero}</h2>
      <p><strong>Cliente:</strong> {factura.clienteNombre}</p>
      <p><strong>Fecha:</strong> {factura.fecha}</p>
      <p><strong>Estado:</strong> {factura.estado}</p>
      <p><strong>Total:</strong> {factura.totales.total.toFixed(2)} €</p>

      <div style={{ display: "flex", gap: ".5rem", marginTop: ".75rem" }}>
        <Link to={`/facturas/${id}/editar`}>Editar</Link>
        <Link to="/facturas">Volver</Link>
      </div>
    </div>
  );
};

export default FacturaDetalle;
'

create_if_missing "$FACT_DIR/Facturas.css"        "$FACTURAS_CSS"
create_if_missing "$FACT_DIR/Facturas.jsx"        "$FACTURAS_JSX"
create_if_missing "$FACT_DIR/FacturaForm.jsx"     "$FACTURA_FORM_JSX"
create_if_missing "$FACT_DIR/FacturaDetalle.jsx"  "$FACTURA_DETALLE_JSX"

echo "✅ Listo. Archivos creados en: $FACT_DIR"

