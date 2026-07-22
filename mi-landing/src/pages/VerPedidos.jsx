import React, { useEffect, useState } from 'react';
import { pedidosApi } from '../services/pedidosApi';
import PedidoCard from '../components/PedidoCard';
import Buscador from '../components/Buscador';

export default function VerPedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    cargarPedidos();
  }, []);

  const cargarPedidos = async () => {
    try {
      const data = await pedidosApi.getPedidos();
      setPedidos(data);
    } catch (error) {
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  const pedidosFiltrados = pedidos.filter((p) => {
    const term = busqueda.toLowerCase();
    return (
      p.cliente?.nombre?.toLowerCase().includes(term) ||
      p.cliente?.email?.toLowerCase().includes(term) ||
      p.estado?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-center mb-4" style={{ color: 'var(--eco-verde-oscuro)' }}>
        📦 Compras de EcoWear
      </h2>
      <Buscador busqueda={busqueda} setBusqueda={setBusqueda} />

      {cargando ? (
        <div className="text-center py-5">
          <div className="spinner-border text-success" role="status"></div>
          <p className="mt-2 text-muted">Cargando registros desde la API...</p>
        </div>
      ) : pedidosFiltrados.length === 0 ? (
        <div className="alert alert-warning text-center">No se encontraron registros de compras.</div>
      ) : (
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {pedidosFiltrados.map((pedido) => (
              <PedidoCard key={pedido._id} pedido={pedido} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}