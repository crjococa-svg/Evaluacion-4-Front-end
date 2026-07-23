import React from 'react';
import { styles } from '../styles';

export default function ProductCatalog({ productos, onAgregarAlCarrito }) {
  return (
    <>
      <header style={styles.hero}>
        <h1 style={styles.heroTitulo}>Viste el Cambio que el Planeta Necesita</h1>
        <p style={styles.heroSubtitulo}>
          Moda ética, biodegradable y de comercio justo. Confeccionada con respeto al medio ambiente.
        </p>
      </header>

      <div style={styles.banner}>
        Usa el código <strong>ECOVIDA</strong> para un 15% de descuento adicional.
      </div>

      <section style={styles.seccionContenedor}>
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Nuestros Productos</h2>
        
        {productos && productos.length > 0 ? (
          <div style={styles.gridProductos}>
            {productos.map((item) => (
              <div key={item.id || item._id} style={styles.tarjetaProducto}>
                <img 
                  src={item.imagen || item.image || 'https://via.placeholder.com/200'} 
                  alt={item.nombre || item.name} 
                  style={styles.imagenProducto} 
                />
                <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                  <div>
                    <span style={styles.badgeTipo}>{item.tipo || item.category || 'Ropa'}</span>
                    <h3 style={{ fontSize: '1.1rem', margin: '0.5rem 0' }}>{item.nombre || item.name}</h3>
                    <p style={{ margin: '0.3rem 0', color: '#666', fontSize: '0.9rem' }}>
                      <strong>Talla:</strong> {item.talla || item.size || 'Única'}
                    </p>
                    {item.color && (
                      <p style={{ margin: '0.3rem 0', color: '#666', fontSize: '0.9rem' }}>
                        <strong>Color:</strong> {item.color}
                      </p>
                    )}
                    <p style={styles.precioText}>${(item.precio || item.price || 0).toLocaleString()}</p>
                  </div>
                  <button 
                    style={styles.btnAgregar}
                    onClick={() => onAgregarAlCarrito(item)}
                  >
                    Agregar al Carrito
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
            No hay productos disponibles en este momento.
          </p>
        )}
      </section>
    </>
  );
}
