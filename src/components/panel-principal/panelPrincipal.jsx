import { NavLink, BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Proyectos from "../pages/Proyectos.jsx";
import Estaciones from "../pages/Estaciones/Estaciones.jsx";
import Contratos from "../pages/Contratos/Contratos.jsx";
import Tarifarios from "../pages/Tarifarios/Tarifarios.jsx";
import cieteLogo from "../../assets/icon_Ciete.png";

function PanelPricipal() {
  return (
    <>
      <header className="cabecera d-flex justify-content-between align-items-center px-4 py-3">
        <div className="d-flex align-items-center">
          <img src={cieteLogo} alt="Logo Ciete" className="me-2 rounded logo-empresa" />
          <h5 className="cabecera-texto mb-0 fw-bold">Ciete</h5>
        </div>
        <i className="bi bi-person-circle fs-3"></i>
      </header>

      <BrowserRouter>
        <main className="container-fluid">
          <div className="row flex-nowrap">
            <aside className="menu-lateral col-12 col-md-3 col-lg-2 sidebar p-4">
              <h5>Menú</h5>
              <ul className="nav flex-column">

                <li className="nav-item mb-2">
                  <NavLink to="/proyectos" className={({ isActive }) => isActive ? "menu-clase-activa" : "menu-clase"}>
                    Proyectos
                  </NavLink>
                </li>

                <li className="nav-item mb-2">
                  <NavLink to="/estaciones" className={({ isActive }) => isActive ? "menu-clase-activa" : "menu-clase"}>
                    Estaciones
                  </NavLink>
                </li>

                <li className="nav-item mb-2">
                  <NavLink to="/contratos" className={({ isActive }) => isActive ? "menu-clase-activa" : "menu-clase"}>
                    Contratos / Tarifarios
                  </NavLink>
                </li>

              </ul>
            </aside>

            <div className="col py-4 px-5">
              <Routes>
                <Route path="/" element={<Navigate to="/proyectos" replace />} />
                <Route path="/proyectos" element={<Proyectos />} />
                <Route path="/estaciones" element={<Estaciones />} />
                <Route path="/contratos" element={<Contratos />} />
                <Route path="/tarifarios/:idTarifario" element={<Tarifarios />} />
              </Routes>
            </div>
          </div>
        </main>
      </BrowserRouter>

      <footer className="footer">
        <small>© 2025 Ciete S.L.</small>
      </footer>
    </>
  );
}

export default PanelPricipal;
