import React from 'react';
import { Link } from 'react-router-dom';

export default function PedidoCard({ pedido }) {
  const { _id, cliente, items, total, estado, fecha } = pedido;

  return (
    <div className="card card-pedido shadow-sm rounded-3 mb-4">
      <div className="card-header bg-white d-flex justify-content-between align-items-center border-bottom py-3">
        <div>
          <h5 className="fw-bold mb-0" style={{ color: 'var(--eco-verde-oscuro)' }}>
            👤 {cliente?.nombre || "Cliente sin nombre"}
          </h5>
          <small className="text-muted">✉️ {cliente?.email} | 📍 {cliente?.direccion}</small>
        </div>
        <span className={`badge ${estado === 'completado' ? 'bg-success' : 'bg-warning text-dark'} text-uppercase px-3 py-2`}>
          {estado}
        </span>
      </div>

      <div className="card-body">
        <h6 className="fw-semibold text-muted mb-2">Prendas / Ítems Embebidos:</h6>
        <ul className="list-group list-group-flush mb-3">
          {items && items.length > 0 ? (
            items.map((item, index) => (
              <li key={index} className="list-group-item d-flex justify-content-between align-items-center px-0 bg-transparent">
                <div>
                  <strong>{item.nombre}</strong> (Talla: {item.talla}, Color: {item.color})
                  <div className="small text-muted">Cant: {item.cantidad} x ${item.precio?.toLocaleString('es-CL')}</div>
                </div>
                <span className="fw-bold">${(item.cantidad * item.precio)?.toLocaleString('es-CL')}</span>
              </li>
            ))
          ) : (
            <li className="list-group-item px-0 text-muted bg-transparent">Sin ítems seleccionados</li>
          )}
        </ul>

        <div className="d-flex justify-content-between align-items-center border-top pt-3">
          <div>
            <span className="text-muted small">Fecha: {fecha?.substring(0, 10)}</span>
            <div className="fs-5 fw-bold text-custom-ocre">Total: ${total?.toLocaleString('es-CL')}</div>
          </div>
          <div className="d-flex gap-2">
            <Link to={`/editar/${_id}`} className="btn btn-outline-secondary btn-sm">
              ✏️ Editar
            </Link>
            <Link to={`/eliminar/${_id}`} className="btn btn-outline-danger btn-sm">
              🗑️ Eliminar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}