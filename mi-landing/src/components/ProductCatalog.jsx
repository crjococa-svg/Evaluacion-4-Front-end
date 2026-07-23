import React, { useState } from 'react';
import { styles } from '../styles';

export default function ProductCatalog({ productos, onAgregarAlCarrito }) {
  const [tallasSeleccionadas, setTallasSeleccionadas] = useState({});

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
            {productos.map((item) => {
              const tallaActual = tallasSeleccionadas[item.id || item._id] || item.talla || item.size || 'M';

              return (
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
                        <strong>Talla actual:</strong> {tallaActual}
                      </p>
                      <label style={{ display: 'block', margin: '0.5rem 0 1rem', color: '#334155', fontSize: '0.9rem' }}>
                        Selecciona talla:
                        <select
                          value={tallaActual}
                          onChange={(e) => setTallasSeleccionadas({
                            ...tallasSeleccionadas,
                            [item.id || item._id]: e.target.value
                          })}
                          style={styles.selectTalla}
                        >
                          <option value="S">S</option>
                          <option value="M">M</option>
                          <option value="L">L</option>
                          <option value="XL">XL</option>
                        </select>
                      </label>
                      {item.color && (
                        <p style={{ margin: '0.3rem 0', color: '#666', fontSize: '0.9rem' }}>
                          <strong>Color:</strong> {item.color}
                        </p>
                      )}
                      <p style={styles.precioText}>${(item.precio || item.price || 0).toLocaleString()}</p>
                    </div>
                    <button 
                      style={styles.btnAgregar}
                      onClick={() => onAgregarAlCarrito({ ...item, talla: tallaActual })}
                    >
                      Agregar al Carrito
                    </button>
                  </div>
                </div>
              );
            })}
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
