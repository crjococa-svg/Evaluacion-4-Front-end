import React from 'react';

export default function Buscador({ busqueda, setBusqueda }) {
  return (
    <div className="row mb-4">
      <div className="col-md-8 mx-auto">
        <div className="input-group shadow-sm">
          <span className="input-group-text bg-white border-end-0">🔍</span>
          <input
            type="text"
            className="form-control border-start-0 ps-0"
            placeholder="Buscar por cliente, email o estado..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}