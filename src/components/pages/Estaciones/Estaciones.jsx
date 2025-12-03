import { useState } from "react";
import {
  getEstaciones,
  updateEstacion,
  deleteEstacion,
} from "../../../services/api";
import Detallestaciones from "./DetalleEstacion";
import "./Estaciones.css";
import FormularioEstacion from "./FormularioEstacion";

function Estaciones() {
  const [estaciones, setEstaciones] = useState([]);
  const [estacionDetalle, setEstacionDetalle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newName, setNewName] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [inputNombre, setInputNombre] = useState("");
  const [inputProvincia, setInputProvincia] = useState("");
  const [numPaginas, setNunPaginas] = useState(0);
  const [altaEstacion, setAltaEstacion] = useState(false);

  const filtrar = () => {
    // llamar a API /getEstaciones pasandole los filtros
    buscarEstaciones();
  };

  const buscarEstaciones = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        codigo: inputValue,
        nombre: inputNombre,
        provincia: inputProvincia,
      };
      const data = await getEstaciones(params);

      if (data && data.length > 0) {
        setNunPaginas(Math.trunc(data.length / 5) + 1);
      }

      setEstaciones(data || []);
    } catch (err) {
      setError(err.message || "Error cargando estaciones");
    } finally {
      setLoading(false);
    }
  };

  const detalleEstacion = (estacion) => {
    setEstacionDetalle(estacion);
  };

  const cerrarDetalle = (dato) => {
    setEstacionDetalle(null);
  };

  // if (loading) return <div>Cargando estaciones...</div>;
  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;
  if (estacionDetalle && !altaEstacion)
    return <Detallestaciones datos={estacionDetalle} volver={cerrarDetalle} />;
  if (estacionDetalle && altaEstacion)
  return <FormularioEstacion datos={estacionDetalle} onSubmit={(payload) => console.log(payload)} />

  return (
    <section className="col p-4">
      <h4 className="mb-4">Lista de estaciones </h4>
      <div className="contenedor-filtros">
        <div className="input-group contenedor-input">
          <input
            name="codigo"
            type="text"
            value={inputValue}
            placeholder="Código"
            aria-label="First name"
            className="form-control"
            onChange={(e) => setInputValue(e.target.value)}
          />
          <input
            type="text"
            value={inputNombre}
            placeholder="Nombre"
            aria-label="First name"
            className="form-control"
            onChange={(e) => setInputNombre(e.target.value)}
          />
          <input
            type="text"
            value={inputProvincia}
            placeholder="Provincia"
            aria-label="First name"
            className="form-control"
            onChange={(e) => setInputProvincia(e.target.value)}
          />
        </div>
        <div className="contenerdor-boton-busqueda">
          <button onClick={filtrar} type="button" className="btn btn-outline-danger">
            Buscar
          </button>
        </div>
      </div>

      <div className="contenedor-info-btns">
        <div class="d-grid gap-2 d-md-flex justify-content-md-start">
          {estaciones && estaciones.length > 0 && (
            <span>Resultados: {estaciones.length}</span>
          )}
        </div>

        <div class="d-grid gap-2 d-md-flex justify-content-md-end">
          <button class="btn btn-outline-primary" type="button" onClick={()=>setAltaEstacion(true)}>
            <i title="Volver a Estaciones" className="bi bi-plus"></i>
          </button>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead className="table-primary">
            <tr>
              <th>Código</th>
              <th>Sociedad</th>
              <th>Nombre</th>
              <th>Provincia</th>
              <th>Delegado</th>
              <th>Mantenimiento</th>
              <th>Telf. Oficina</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {estaciones && estaciones.length === 0 && (
              <tr>
                <td colspan="8">
                  <div className="container-sin-resultados">
                    <span>Sin resultados</span>
                  </div>
                </td>
              </tr>
            )}
            {estaciones.map((estacion) => (
              <tr key={estacion.codigo}>
                <td>{estacion.codigo}</td>
                <td>{estacion.sociedad}</td>
                <td>{estacion.nombre}</td>
                <td>{estacion.provincia}</td>
                <td>{estacion.delegado}</td>
                <td>{estacion.tipoMantenimiento}</td>
                <td>{estacion.telefonoOficina}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => detalleEstacion(estacion)}
                  >
                    Ver
                  </button>
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => {
                      detalleEstacion(estacion);
                      setAltaEstacion(true);
                    }}
                  >
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Paginacion */}
        {estaciones && estaciones.length >0 && <nav aria-label="...">
          <ul className="pagination">
            <li className="page-item disabled">
              <span className="page-link">Anterior</span>
            </li>
            {Array.from({ length: numPaginas }).map((_, i) => (
              <li className="page-item" key={i}>
                <a className="page-link" href="#">
                  {i + 1}
                </a>
              </li>
            ))}
            <li className="page-item">
              <a className="page-link" href="#">
                Siguiente
              </a>
            </li>
          </ul>
        </nav>}
      </div>
    </section>
  );
}

export default Estaciones;
