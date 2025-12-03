function Proyectos() {
  // const [count, setCount] = useState(0)

  return (
    <section className="col p-4">
      <h4 className="mb-4">Lista de proyectos </h4>
      <div className="contenedor-filtros">
        <div className="input-group contenedor-input">
          <input
            type="text"
            value=""
            placeholder="Código"
            aria-label="First name"
            className="form-control"
          />
          <input
            type="text"
            value=""
            
            aria-label="First name"
            className="form-control"
          />
        </div>
        <div className="contenerdor-boton-busqueda">
        <button type="button" className="btn btn-primary">
          Buscar
        </button>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead className="table-primary">
            <tr>
              <th>#</th> <th>Nombre</th> <th>Proyecto</th> <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td> <td>Ana Gómez</td> <td>Alpha</td>
              <td>
                <span className="badge bg-success">Activo</span>
              </td>
              <td>
                <button className="btn btn-sm btn-outline-primary">Ver</button>
              </td>
            </tr>
            <tr>
              <td>2</td> <td>Carlos Ruiz</td> <td>Beta</td>
              <td>
                <span className="badge bg-warning text-dark">Pendiente</span>
              </td>
              <td>
                <button className="btn btn-sm btn-outline-primary">Ver</button>
              </td>
            </tr>
            <tr>
              <td>3</td> <td>Lucía Pérez</td> <td>Gamma</td>
              <td>
                <span className="badge bg-danger">Inactivo</span>
              </td>
              <td>
                <button className="btn btn-sm btn-outline-primary">Ver</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Proyectos;
