import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { pedidosApi } from '../services/pedidosApi';
import PedidoForm from '../components/PedidoForm';

export default function EditarPedido() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pedido, setPedido] = useState(null);

  useEffect(() => {
    pedidosApi.getPedidoById(id).then(setPedido).catch(console.error);
  }, [id]);

  const handleActualizar = async (pedidoActualizado) => {
    try {
      await pedidosApi.updatePedido(id, pedidoActualizado);
      alert("📝 Registro actualizado correctamente");
      navigate("/");
    } catch (error) {
      alert("Error al actualizar");
    }
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-center mb-4" style={{ color: 'var(--eco-verde-oscuro)' }}>
        ✏️ Editar Compra ({id})
      </h2>
      <div className="row justify-content-center">
        <div className="col-lg-9">
          {pedido ? (
            <PedidoForm pedidoInicial={pedido} onSubmit={handleActualizar} tituloBoton="Guardar Cambios" />
          ) : (
            <p className="text-center">Cargando datos...</p>
          )}
        </div>
      </div>
    </div>
  );
}