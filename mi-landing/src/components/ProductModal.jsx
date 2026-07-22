import React, { useState } from 'react';

export default function ProductModal({ producto, onClose, onAgregarAlCarrito }) {
  if (!producto) return null;

  const [tallaSeleccionada, setTallaSeleccionada] = useState(producto.tallas[0]);

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0">
          <div className="modal-header modal-custom-header">
            <h5 className="modal-title fw-bold">{producto.nombre}</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body p-4">
            <img src={producto.imagen} alt={producto.nombre} className="w-100 rounded mb-3 object-fit-cover" style={{ height: '240px' }} />
            <h4 className="fw-bold mb-2 text-custom-ocre">${producto.precio.toLocaleString('es-CL')}</h4>
            <span className="badge bg-success mb-3">{producto.material}</span>
            <p className="text-dark mb-3">{producto.descripcion}</p>

            {/* Elección de Talla en Modal */}
            <div className="mb-3">
              <label className="fw-bold text-dark d-block mb-2">Selecciona tu Talla:</label>
              <div className="d-flex gap-2">
                {producto.tallas.map((talla) => (
                  <button
                    key={talla}
                    type="button"
                    className={`btn px-3 py-1 ${
                      tallaSeleccionada === talla ? 'btn-custom-secondary fw-bold' : 'btn-outline-secondary'
                    }`}
                    onClick={() => setTallaSeleccionada(talla)}
                  >
                    {talla}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="modal-footer bg-light">
            <button type="button" className="btn btn-outline-secondary" onClick={onClose}>
              Cerrar
            </button>
            <button 
              type="button" 
              className="btn btn-custom-primary" 
              onClick={() => {
                onAgregarAlCarrito(producto, tallaSeleccionada);
                onClose();
              }}
            >
              Añadir {tallaSeleccionada} al Carrito 🛒
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}