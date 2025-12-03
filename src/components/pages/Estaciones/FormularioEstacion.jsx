import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

/**
 * FormularioEstacion
 *
 * Props:
 *  - datos: objeto con los valores iniciales (por ejemplo datos.sociedad, datos.emailSede, ...)
 *  - onSubmit: función (formData) => void cuando se envía el formulario y pasa validación
 *  - onCancel: función opcional para cancelar/volver
 *
 * Validaciones incluidas:
 *  - Sociedad (nombre) y Dirección son obligatorios
 *  - Emails validados con patrón simple
 *  - Teléfonos validados con patrón simple
 *  - Código postal validado como 4-5 dígitos
 */

const FIELDS = [
  { label: 'Sociedad', key: 'sociedad', type: 'text', required: true },
  { label: 'Email sede', key: 'emailSede', type: 'email' },
  { label: 'Teléfono oficina', key: 'telefonoOficina', type: 'tel' },
  { label: 'Dirección', key: 'direccion', type: 'text', required: true },
  { label: 'Código postal', key: 'cp', type: 'text' },
  { label: 'Poblacion', key: 'poblacion', type: 'text' },
  { label: 'Provincia', key: 'provincia', type: 'text' },
  { label: 'CCAA', key: 'ccaa', type: 'text' },
  { label: 'Delegación', key: 'delegacion', type: 'text' },
  { label: 'Delegado', key: 'delegado', type: 'text' },
  { label: 'Técnico Gestión', key: 'tecnicoGestion', type: 'text' },
  { label: 'Telf. Técnico', key: 'telefonoTecnico', type: 'tel' },
  { label: 'Email Técnico', key: 'emailTecnico', type: 'email' },
  { label: 'Responsable', key: 'responsable', type: 'text' },
  { label: 'Telf Responsable', key: 'telefonoResponsable', type: 'tel' },
  { label: 'Tipo Mantenimiento', key: 'tipoMantenimiento', type: 'text' },
  { label: 'Tipo', key: 'tipo', type: 'text' },
  { label: 'Num. Margenes', key: 'numMargenes', type: 'number' }
];

function isValidEmail(value) {
  if (!value) return true;
  // patrón simple y razonable para validación front
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value) {
  if (!value) return true;
  // permite dígitos, espacios, guiones, paréntesis y +, mínimo 6 caracteres
  return /^[+0-9()\s\-]{6,}$/.test(value);
}

function isValidCP(value) {
  if (!value) return true;
  // 4 o 5 dígitos típicos para códigos postales
  return /^\d{4,5}$/.test(value);
}

export default function FormularioEstacion({ datos = {}, onSubmit = () => {}, onCancel }) {
  const [formData, setFormData] = useState(() => {
    // inicializar con claves conocidas, evitando undefined
    const init = {};
    FIELDS.forEach((f) => {
      const val = datos?.[f.key];
      init[f.key] = val === undefined || val === null ? '' : val;
    });
    return init;
  });

  const [errors, setErrors] = useState({});

  // Si cambian los datos iniciales, actualizar el formulario
  useEffect(() => {
    const init = {};
    FIELDS.forEach((f) => {
      const val = datos?.[f.key];
      init[f.key] = val === undefined || val === null ? '' : val;
    });
    setFormData(init);
    setErrors({});
  }, [datos]);

  const handleChange = (key) => (e) => {
    const value = e.target.type === 'number' ? e.target.value : e.target.value;
    setFormData((prev) => ({ ...prev, [key]: value }));
    // remover error en cuanto el usuario modifica
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  const validate = () => {
    const v = {};
    // required fields
    FIELDS.forEach((f) => {
      if (f.required && (!formData[f.key] || String(formData[f.key]).trim() === '')) {
        v[f.key] = `${f.label} es obligatorio`;
      }
    });

    // emails
    ['emailSede', 'emailTecnico'].forEach((k) => {
      if (formData[k] && !isValidEmail(formData[k])) {
        v[k] = 'Email no válido';
      }
    });

    // phones
    ['telefonoOficina', 'telefonoTecnico', 'telefonoResponsable'].forEach((k) => {
      if (formData[k] && !isValidPhone(formData[k])) {
        v[k] = 'Teléfono no válido';
      }
    });

    // cp
    if (formData.cp && !isValidCP(formData.cp)) {
      v.cp = 'Código postal no válido (4-5 dígitos)';
    }

    setErrors(v);
    return Object.keys(v).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      // focus en primer error (mejor experiencia)
      const firstKey = Object.keys(errors)[0];
      if (firstKey) {
        const el = document.querySelector(`[name="${firstKey}"]`);
        if (el) el.focus();
      }
      return;
    }

    // Normalizar numMargenes a entero si viene como decimal/string
    const payload = { ...formData };
    if (payload.numMargenes !== '') {
      const parsed = Number(payload.numMargenes);
      payload.numMargenes = Number.isFinite(parsed) ? Math.trunc(parsed) : payload.numMargenes;
    }

    // Llamada al handler del padre
    onSubmit(payload);
  };

  return (
    <form noValidate onSubmit={handleSubmit}>
      <div className="card">
        <div className="card-body">
          <h5 className="card-title mb-3">Formulario Estación</h5>

          <div className="row">
            {FIELDS.map((f) => {
              const value = formData[f.key] ?? '';
              const error = errors[f.key];
              const inputClass = `form-control ${error ? 'is-invalid' : ''}`;
              const inputProps = {
                name: f.key,
                value,
                onChange: handleChange(f.key),
                className: inputClass,
                placeholder: f.label,
                'aria-label': f.label
              };

              // ajustar type y atributos adicionales
              if (f.type === 'number') {
                inputProps.type = 'number';
                inputProps.min = 0;
                inputProps.step = '1';
              } else if (f.type === 'email') {
                inputProps.type = 'email';
                inputProps.autoComplete = 'email';
              } else if (f.type === 'tel') {
                inputProps.type = 'tel';
              } else {
                inputProps.type = 'text';
              }

              return (
                <div className="col-12 col-md-4 mb-3" key={f.key}>
                  <label className="form-label fw-semibold">{f.label}{f.required ? ' *' : ''}</label>
                  <input {...inputProps} />
                  {error ? <div className="invalid-feedback d-block">{error}</div> : null}
                </div>
              );
            })}
          </div>

          <div className="d-flex gap-2 justify-content-end mt-3">
            <button type="button" className="btn btn-secondary" onClick={() => (onCancel ? onCancel() : window.history.back())}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              Guardar
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

FormularioEstacion.propTypes = {
  datos: PropTypes.object,
  onSubmit: PropTypes.func,
  onCancel: PropTypes.func
};