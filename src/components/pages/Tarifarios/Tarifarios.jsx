import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Tarifarios.css";

export default function Tarifarios() {
  const { idTarifario } = useParams();
  const navigate = useNavigate();

  const [tarifario, setTarifario] = useState(null);
  const [servicios, setServicios] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("servicios")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const tarifarios = JSON.parse(localStorage.getItem("tarifarios")) || [];
    const encontrado = tarifarios.find((t) => t.id === idTarifario);
    setTarifario(encontrado || { nombre: "(sin nombre)", fecha: "" });
  }, [idTarifario]);

  useEffect(() => {
    localStorage.setItem("servicios", JSON.stringify(servicios));
  }, [servicios]);

  const [mostrandoFormulario, setMostrandoFormulario] = useState(false);
  const [form, setForm] = useState({ id: null, nombre: "", precio: "" });

  const abrirNuevo = () => {
    setForm({ id: null, nombre: "", precio: "" });
    setMostrandoFormulario(true);
  };

  const abrirEditar = (s) => {
    setForm({ id: s.id, nombre: s.nombre, precio: s.precio });
    setMostrandoFormulario(true);
  };

  const guardar = (e) => {
    e.preventDefault();
    const precioNum = Number(form.precio);
    if (!form.nombre.trim() || isNaN(precioNum) || precioNum < 0) return;

    if (form.id) {
      setServicios((prev) =>
        prev.map((p) =>
          p.id === form.id
            ? { ...p, nombre: form.nombre.trim(), precio: precioNum }
            : p
        )
      );
    } else {
      const nuevo = {
        id: Date.now().toString(),
        nombre: form.nombre.trim(),
        precio: precioNum,
        tarifarioId: idTarifario,
      };
      setServicios((prev) => [...prev, nuevo]);
    }

    setForm({ id: null, nombre: "", precio: "" });
    setMostrandoFormulario(false);
  };

  const eliminarServicio = (id) => {
    if (!confirm("¿Eliminar este servicio?")) return;
    setServicios((prev) => prev.filter((s) => s.id !== id));
  };

  const serviciosAsociados = servicios.filter((s) => s.tarifarioId === idTarifario);

  return (
    <section className="col p-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h4 className="mb-1">Servicios del tarifario {tarifario?.nombre}</h4>
          <small className="text-muted">
            {tarifario?.fecha ? `Fecha: ${tarifario.fecha}` : ""}
          </small>
        </div>

        <div className="d-flex gap-2">
          {!mostrandoFormulario && (
            <button className="btn btn-primary" onClick={abrirNuevo}>
              ➕ Nuevo servicio
            </button>
          )}

          <button
            className="btn btn-outline-secondary"
            onClick={() => navigate("/contratos")}
          >
            ⬅ Volver
          </button>
        </div>
      </div>

      {mostrandoFormulario && (
        <form className="row g-2 mb-3" onSubmit={guardar}>
          <div className="col-12 col-md-6">
            <input
              className="form-control"
              placeholder="Nombre del servicio"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            />
          </div>

          <div className="col-12 col-md-3">
            <input
              className="form-control"
              type="number"
              min="0"
              step="0.01"
              placeholder="Precio"
              value={form.precio}
              onChange={(e) => setForm({ ...form, precio: e.target.value })}
            />
          </div>

          <div className="col-12 col-md-3 d-flex gap-2">
            <button type="submit" className="btn btn-primary">
              Guardar
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => {
                setMostrandoFormulario(false);
                setForm({ id: null, nombre: "", precio: "" });
              }}
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead className="table-primary">
            <tr>
              <th>ID</th>
              <th>Servicio</th>
              <th>Precio</th>
              <th style={{ width: 220 }}>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {serviciosAsociados.length === 0 ? (
              <tr>
                <td colSpan={4}>
                  <div className="text-center py-4">
                    No hay servicios en este tarifario.
                  </div>
                </td>
              </tr>
            ) : (
              serviciosAsociados.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.nombre}</td>
                  <td>{s.precio} €</td>
                  <td className="text-nowrap">
                    <button
                      className="btn btn-sm btn-outline-secondary me-2"
                      onClick={() => abrirEditar(s)}
                    >
                      Editar
                    </button>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => eliminarServicio(s.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
