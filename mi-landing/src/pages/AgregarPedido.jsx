import React from 'react';
import { useNavigate } from 'react-router-dom';
import { pedidosApi } from '../services/pedidosApi';
import PedidoForm from '../components/PedidoForm';

export default function AgregarPedido() {
  const navigate = useNavigate();

  const handleCrear = async (nuevoPedido) => {
    try {
      await pedidosApi.createPedido(nuevoPedido);
      alert("🌱 Compra agregada exitosamente a la API");
      navigate("/");
    } catch (error) {
      alert("Error al agregar el registro");
    }
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-center mb-4" style={{ color: 'var(--eco-verde-oscuro)' }}>
        ➕ Registrar Nueva Compra
      </h2>
      <div className="row justify-content-center">
        <div className="col-lg-9">
          <PedidoForm onSubmit={handleCrear} tituloBoton="Crear Compra en MongoDB" />
        </div>
      </div>
    </div>
  );
}