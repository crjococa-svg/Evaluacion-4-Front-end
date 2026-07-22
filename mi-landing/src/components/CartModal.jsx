import React from 'react';

export default function CartModal({ carrito, onClose, onModificarCantidad, onEliminar, totalCarrito, totalItems }) {
  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0">
          <div className="modal-header modal-custom-header">
            <h5 className="modal-title fw-bold">🛒 Tu Carrito Sostenible</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body p-4">
            {carrito.length === 0 ? (
              <p className="text-center text-muted my-3">Tu carrito está vacío. ¡Añade ropa ecológica!</p>
            ) : (
              <div>
                {carrito.map((item) => (
                  <div key={`${item.id}-${item.talla}`} className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                    <div className="d-flex align-items-center">
                      <img src={item.imagen} alt={item.nombre} style={{ width: '50px', height: '50px', objectFit: 'cover' }} className="rounded me-3" />
                      <div>
                        <h6 className="mb-0 fw-bold">{item.nombre}</h6>
                        <small className="text-muted">Talla: <strong className="text-dark">{item.talla}</strong> | ${item.precio.toLocaleString('es-CL')} c/u</small>
                      </div>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <button className="btn btn-sm btn-outline-secondary py-0 px-2" onClick={() => onModificarCantidad(item.id, item.talla, -1)}>-</button>
                      <span className="fw-bold">{item.cantidad}</span>
                      <button className="btn btn-sm btn-outline-secondary py-0 px-2" onClick={() => onModificarCantidad(item.id, item.talla, 1)}>+</button>
                      <button className="btn btn-sm text-danger ms-2" onClick={() => onEliminar(item.id, item.talla)}>🗑️</button>
                    </div>
                  </div>
                ))}
                <div className="mt-4 p-3 bg-light rounded text-dark">
                  <div className="d-flex justify-content-between mb-2">
                    <span>Prendas totales:</span>
                    <span>{totalItems}</span>
                  </div>
                  <div className="d-flex justify-content-between fs-5 fw-bold">
                    <span>Total a pagar:</span>
                    <span className="text-custom-ocre">${totalCarrito.toLocaleString('es-CL')}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="modal-footer bg-light">
            <button type="button" className="btn btn-outline-secondary" onClick={onClose}>Seguir Comprando</button>
            {carrito.length > 0 && (
              <button 
                type="button" 
                className="btn btn-custom-secondary px-4 fw-bold"
                onClick={() => {
                  alert(`🎉 ¡Compra Simulada con Éxito!\n\nHas adquirido ${totalItems} prendas ecológicas por un total de $${totalCarrito.toLocaleString('es-CL')}.`);
                  window.location.reload();
                }}
              >
                Finalizar Compra
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}