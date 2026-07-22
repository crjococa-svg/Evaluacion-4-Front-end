import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { pedidosApi } from '../services/pedidosApi';

export default function EliminarPedido() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pedido, setPedido] = useState(null);

  useEffect(() => {
    pedidosApi.getPedidoById(id).then(setPedido).catch(console.error);
  }, [id]);

  const handleConfirmarEliminar = async () => {
    try {
      await pedidosApi.deletePedido(id);
      alert("🗑️ Registro eliminado con éxito de la API");
      navigate("/");
    } catch (error) {
      alert("Error al eliminar el registro");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 bg-white p-5 rounded shadow-sm text-center">
          <h3 className="text-danger fw-bold mb-3">¿Eliminar Compra?</h3>
          <p className="text-muted">Esta acción no se puede deshacer en la base de datos de INACAP.</p>
          
          {pedido && (
            <div className="alert alert-light border my-3 text-start">
              <strong>Cliente:</strong> {pedido.cliente?.nombre}<br />
              <strong>Total:</strong> ${pedido.total?.toLocaleString('es-CL')}
            </div>
          )}

          <div className="d-flex justify-content-center gap-3 mt-4">
            <button className="btn btn-secondary px-4" onClick={() => navigate("/")}>
              Cancelar
            </button>
            <button className="btn btn-danger px-4" onClick={handleConfirmarEliminar}>
              Sí, Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}