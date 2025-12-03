import "./DetalleEstacion.css";
import InfoGrid from './InfoGrid';
function Detallestaciones({ datos, volver }) {

  const usuarioArr = [
    { label: 'Código estacion', value: datos.codigo },
    {label:'Sociedad', value:datos.sociedad},
    { label: 'Email sede', value: datos.emailSede },
    { label: 'Teléfono oficina', value: datos.telefonoOficina },
    { label: 'Dirección', value: datos.direccion },
    { label: 'Código postal', value: datos.cp },
    { label: 'Poblacion', value: datos.poblacion },
    { label: 'Provincia', value: datos.provincia },
    { label: 'CCAA', value: datos.ccaa },
    { label: 'Delegación', value: datos.delegacion },
    { label: 'Delegado', value: datos.delegado },
    { label: 'Técnico Gestión', value: datos.tecnicoGestion },
    { label: 'Telf. Técnico', value: datos.telefonoTecnico },
    { label: 'Email Técnico', value: datos.emailTecnico },
    { label: 'Responsable', value: datos.responsable },
    { label: 'Telf Responsable', value: datos.telefonoResponsable },
    { label: 'Tipo Mantenimiento', value: datos.tipoMantenimiento },
    { label: 'Tipo', value: datos.tipo },
    { label: 'Num. Margenes', value: datos.numMargenes }
  ];

  return (
    <section className="col p-4">
      <div className="contenedor-detalle-estacion">
        <div className="contenedor-cabecera">
          <div className="icono-volver" onClick={volver}>
            <i title="Volver a Estaciones" className="bi bi-arrow-left"></i>
          </div>
          <div className="titulo-estacion">
            <h5>{datos.nombre}</h5>
          </div>
        </div>

        <InfoGrid data={usuarioArr} />

      </div>
    </section>
  );
}

export default Detallestaciones;
