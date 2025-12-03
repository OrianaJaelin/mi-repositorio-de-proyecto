import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Contratos.css";

export default function Contratos() {
  const navigate = useNavigate();

  const [tarifarios, setTarifarios] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tarifarios")) || [];
    } catch {
      return [];
    }
  });

  const [mostrandoFormulario, setMostrandoFormulario] = useState(false);
  const [form, setForm] = useState({ id: null, nombre: "", fecha: "" });

  const [filtroNombre, setFiltroNombre] = useState("");
  const [filtroFecha, setFiltroFecha] = useState("");

  useEffect(() => {
    localStorage.setItem("tarifarios", JSON.stringify(tarifarios));
  }, [tarifarios]);

  const abrirNuevo = () => {
    setForm({ id: null, nombre: "", fecha: "" });
    setMostrandoFormulario(true);
  };

  const abrirEditar = (t) => {
    setForm({ id: t.id, nombre: t.nombre, fecha: t.fecha });
    setMostrandoFormulario(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nombre.trim() || !form.fecha) return;

    if (form.id) {
      setTarifarios((prev) =>
        prev.map((p) =>
          p.id === form.id ? { ...p, nombre: form.nombre, fecha: form.fecha } : p
        )
      );
    } else {
      const nuevo = {
        id: Date.now().toString(),
        nombre: form.nombre.trim(),
        fecha: form.fecha,
      };
      setTarifarios((prev) => [...prev, nuevo]);
    }

    setMostrandoFormulario(false);
    setForm({ id: null, nombre: "", fecha: "" });
  };

  const eliminarTarifario = (id) => {
    if (!confirm("¿Eliminar este contrato/tarifario?")) return;

    setTarifarios((prev) => prev.filter((t) => t.id !== id));

    const servicios = JSON.parse(localStorage.getItem("servicios")) || [];
    localStorage.setItem(
      "servicios",
      JSON.stringify(servicios.filter((s) => s.tarifarioId !== id))
    );
  };

  const tarifariosFiltrados = tarifarios.filter((t) => {
    const coincideNombre =
      !filtroNombre || t.nombre.toLowerCase().includes(filtroNombre.toLowerCase());
    const coincideFecha = !filtroFecha || t.fecha === filtroFecha;
    return coincideNombre && coincideFecha;
  });

  return (
    <section className="col p-4">
      <h4 className="mb-4">Lista de contratos / tarifarios</h4>

      <div className="contenedor-filtros mb-3">
        <div className="input-group contenedor-input">
          <input
            type="text"
            placeholder="Nombre"
            className="form-control"
            value={filtroNombre}
            onChange={(e) => setFiltroNombre(e.target.value)}
          />
          <input
            type="date"
            className="form-control"
            value={filtroFecha}
            onChange={(e) => setFiltroFecha(e.target.value)}
          />
        </div>

        <div className="contenerdor-boton-busqueda">
          <button className="btn btn-primary">Buscar</button>
        </div>
      </div>

      <div className="d-flex justify-content-end mb-3">
        {!mostrandoFormulario && (
          <button className="btn btn-outline-primary" onClick={abrirNuevo}>
            ➕ Nuevo contrato/tarifario
          </button>
        )}
      </div>

      {mostrandoFormulario && (
        <form className="row g-2 mb-4" onSubmit={handleSubmit}>
          <div className="col-12 col-md-5">
            <input
              className="form-control"
              placeholder="Nombre"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            />
          </div>

          <div className="col-12 col-md-3">
            <input
              className="form-control"
              type="date"
              value={form.fecha}
              onChange={(e) => setForm({ ...form, fecha: e.target.value })}
            />
          </div>

          <div className="col-12 col-md-4 d-flex gap-2">
            <button type="submit" className="btn btn-primary">
              {form.id ? "Guardar cambios" : "Crear"}
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => {
                setMostrandoFormulario(false);
                setForm({ id: null, nombre: "", fecha: "" });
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
              <th>Nombre</th>
              <th>Fecha</th>
              <th style={{ width: 260 }}>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {tarifariosFiltrados.length === 0 ? (
              <tr>
                <td colSpan={4}>
                  <div className="text-center py-4">No hay contratos/tarifarios.</div>
                </td>
              </tr>
            ) : (
              tarifariosFiltrados.map((t) => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.nombre}</td>
                  <td>{t.fecha}</td>
                  <td className="text-nowrap">
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => navigate(`/tarifarios/${t.id}`)}
                    >
                      Ver servicios
                    </button>

                    <button
                      className="btn btn-sm btn-outline-secondary me-2"
                      onClick={() => abrirEditar(t)}
                    >
                      Editar
                    </button>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => eliminarTarifario(t.id)}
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
