import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Link, BrowserRouter, Route, Routes } from "react-router-dom";
import PanelPricipal from "./components/panel-principal/panelPrincipal.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <h1>Gestion de proyectos Ciete</h1>
      <p className="read-the-docs">
        Proyecto para la gestion de presupuestos y proyectos de Ciete
      </p>
      <form>
        <input type='text' placeholder='Usuario'/>
        <input type='password' placeholder='Contraseña'/>   
      </form> */}

      <PanelPricipal />
    </>
  );
}

export default App;
