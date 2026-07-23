import React, { useState } from 'react';
import { styles } from '../styles';

export default function ShoppingCart({ 
  carrito, 
  onEliminarDelCarrito, 
  onProcesarPedido,
  onVerProductos
}) {
  const [datosCliente, setDatosCliente] = useState({ cliente: '', email: '', direccion: '' });
  const [procesando, setProcesando] = useState(false);
  
  const totalCarrito = carrito.reduce((sum, item) => sum + item.precio, 0);

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setProcesando(true);
    try {
      await onProcesarPedido(datosCliente, carrito, totalCarrito);
      setDatosCliente({ cliente: '', email: '', direccion: '' });
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setProcesando(false);
    }
  };

  return (
    <section style={styles.seccionContenedor}>
      <h2>Tu Carrito de Compras</h2>

      {carrito.length === 0 ? (
        <p>
          El carrito está vacío.{' '}
          <button 
            onClick={onVerProductos} 
            style={{ 
              color: '#1b804e', 
              cursor: 'pointer', 
              background: 'none', 
              border: 'none', 
              textDecoration: 'underline', 
              fontWeight: 'bold' 
            }}
          >
            Ver productos disponibles
          </button>
        </p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          
          {/* Lista de productos agregados */}
          <div>
            <h3>Productos Seleccionados</h3>
            {carrito.map((item, index) => (
              <div key={index} style={styles.itemCarrito}>
                <img src={item.imagen || 'https://via.placeholder.com/60'} alt={item.nombre} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
                <div style={{ flexGrow: 1 }}>
                  <h4 style={{ margin: '0 0 0.2rem 0' }}>{item.nombre}</h4>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>
                    Tipo: {item.tipo || 'N/A'} | Talla: {item.talla || 'Única'}
                  </p>
                  <strong style={{ color: '#1b804e' }}>${item.precio.toLocaleString()}</strong>
                </div>
                <button 
                  onClick={() => onEliminarDelCarrito(index)} 
                  style={styles.btnEliminar}
                >
                  Eliminar
                </button>
              </div>
            ))}

            <div style={styles.totalBox}>
              <span>Total a pagar:</span>
              <span style={{ color: '#1b804e', fontSize: '1.4rem' }}>${totalCarrito.toLocaleString()}</span>
            </div>
          </div>

          {/* Formulario de cliente para procesar la orden */}
          <div style={styles.formCheckout}>
            <h3>Datos para el Envío</h3>
            <form onSubmit={manejarSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Nombre del Cliente:</label>
                <input 
                  type="text" 
                  style={styles.input}
                  required 
                  value={datosCliente.cliente}
                  onChange={(e) => setDatosCliente({ ...datosCliente, cliente: e.target.value })}
                  placeholder="Ej: Juan Pérez"
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Email:</label>
                <input 
                  type="email" 
                  style={styles.input}
                  required 
                  value={datosCliente.email}
                  onChange={(e) => setDatosCliente({ ...datosCliente, email: e.target.value })}
                  placeholder="Ej: juan@correo.com"
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Dirección de Envío:</label>
                <input 
                  type="text" 
                  style={styles.input}
                  required 
                  value={datosCliente.direccion}
                  onChange={(e) => setDatosCliente({ ...datosCliente, direccion: e.target.value })}
                  placeholder="Ej: Av. Alameda 123, Depto 45"
                />
              </div>
              <button type="submit" style={styles.btnAgregar} disabled={procesando}>
                {procesando ? 'Procesando...' : 'Confirmar y Finalizar Pedido'}
              </button>
            </form>
          </div>

        </div>
      )}
    </section>
  );
}
