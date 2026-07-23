import React, { useState, useEffect } from 'react';
import { styles } from '../styles';

export default function OrdersList({ pedidos, onActualizarPedido, onEliminarPedido }) {
  const [estadoSeleccionado, setEstadoSeleccionado] = useState({});

  useEffect(() => {
    setEstadoSeleccionado(
      Object.fromEntries(pedidos.map((ped) => [(ped._id || ped.id), ped.estado || 'pendiente']))
    );
  }, [pedidos]);

  return (
    <section style={styles.seccionContenedor}>
      <h2>Pedidos Realizados</h2>

      {pedidos.length === 0 ? (
        <p>No hay pedidos registrados.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {pedidos.map((ped) => {
            const pedidoId = ped._id || ped.id;
            const estadoActual = estadoSeleccionado[pedidoId] || ped.estado || 'pendiente';

            return (
              <div key={pedidoId} style={styles.tarjetaPedido}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '0.5rem', marginBottom: '0.8rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <h3 style={{ margin: 0, color: '#1b804e' }}>Pedido #{pedidoId}</h3>
                    <p style={{ margin: '0.2rem 0', fontWeight: 'bold' }}>👤 Cliente: {ped.cliente?.nombre || ped.cliente || 'No especificado'}</p>
                    <p style={{ margin: '0.1rem 0', fontSize: '0.9rem', color: '#666' }}>📧 Email: {ped.cliente?.email || 'No especificado'}</p>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: '#555' }}>📍 Dirección: {ped.cliente?.direccion || 'No especificada'}</p>
                    {ped.fecha && (
                      <p style={{ margin: '0.1rem 0', fontSize: '0.9rem', color: '#888' }}>📅 Fecha: {ped.fecha}</p>
                    )}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2d3748' }}>
                      Total: ${(ped.total || 0).toLocaleString()}
                    </span>
                    <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.85rem', padding: '0.3rem 0.6rem', backgroundColor: '#e6f4ea', color: '#1b804e', borderRadius: '4px', display: 'inline-block' }}>
                      {ped.estado || 'pendiente'}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'end', marginBottom: '1rem' }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.95rem', color: '#334155' }}>
                    Estado del pedido:
                    <select
                      value={estadoActual}
                      onChange={(e) => setEstadoSeleccionado({
                        ...estadoSeleccionado,
                        [pedidoId]: e.target.value,
                      })}
                      style={styles.selectEstado}
                    >
                      <option value="pendiente">Pendiente</option>
                      <option value="enviado">Enviado</option>
                      <option value="recibido">Recibido</option>
                    </select>
                  </label>

                  <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                    <button
                      style={{ ...styles.btnAgregar, backgroundColor: '#2563eb', width: 'auto', minWidth: '120px' }}
                      onClick={() => onActualizarPedido(pedidoId, estadoActual)}
                    >
                      Guardar estado
                    </button>
                    <button
                      style={{ ...styles.btnEliminar, marginLeft: '0.25rem', width: 'auto', minWidth: '120px' }}
                      onClick={() => onEliminarPedido(pedidoId)}
                    >
                      Eliminar pedido
                    </button>
                  </div>
                </div>

                <h4 style={{ margin: '0.5rem 0', fontSize: '0.95rem', color: '#4a5568' }}>Carrito comprado:</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {ped.items && ped.items.length > 0 ? (
                    ped.items.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', backgroundColor: '#fff', padding: '0.5rem 0.8rem', borderRadius: '4px', border: '1px solid #e2e8f0' }}>
                        <span>• {item.nombre || item.name} (Talla: {item.talla || item.size || 'Única'}{item.color ? `, Color: ${item.color}` : ''})</span>
                        <strong>${(item.precio || 0).toLocaleString()}</strong>
                      </div>
                    ))
                  ) : (
                    <p style={{ fontSize: '0.9rem', color: '#999' }}>No hay items en este pedido</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
