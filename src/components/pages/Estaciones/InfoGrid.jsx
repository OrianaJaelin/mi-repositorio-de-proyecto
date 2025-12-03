import React from 'react';
import PropTypes from 'prop-types';

export default function InfoGrid({ data }) {
  // Normalizar a array de {label, value} para mantener el orden
  const entries = Array.isArray(data)
    ? data
    : Object.entries(data).map(([k, v]) => ({
        label: String(k).replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        value: v,
      }));

  // Agrupar en 3
  const agrupaArray = (arr, size) => {
    const res = [];
    for (let i = 0; i < arr.length; i += size) {
      res.push(arr.slice(i, i + size));
    }
    return res;
  };

  const rows = agrupaArray(entries, 3);

  return (
    <div className="container py-3">
      <div className="card">
        <div className="card-body">
          {rows.map((group, rowIdx) => (
            <div className="row mb-3" key={rowIdx}>
              {group.map((item, colIdx) => (
                <div className="col-12 col-md-4 mb-2" key={colIdx}>
                  <div className="small text-muted fw-semibold">{item.label}</div>
                  <div>{item.value ?? '-'}</div>
                </div>
              ))}
              {/* Rellenar columnas vacías si la última fila tiene menos de 3 */}
              {group.length < 3 &&
                Array.from({ length: 3 - group.length }).map((_, i) => (
                  <div className="col-12 col-md-4 mb-2" key={`empty-${i}`} />
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

InfoGrid.propTypes = {
  data: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string,
        value: PropTypes.any,
      })
    ),
  ]).isRequired,
};