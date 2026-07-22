import React, { useState } from 'react';

export default function ProductGrid({ productos, onVerDetalles, onAgregarAlCarrito }) {
  const [categoriaActiva, setCategoriaActiva] = useState('todos');
  const [tallasSeleccionadas, setTallasSeleccionadas] = useState({});

  const categorias = ['todos', 'camisetas', 'pantalones', 'vestidos', 'chaquetas', 'accesorios'];

  const productosFiltrados = categoriaActiva === 'todos' 
    ? productos 
    : productos.filter(p => p.categoria === categoriaActiva);

  const manejarCambioTalla = (productoId, talla) => {
    setTallasSeleccionadas({ ...tallasSeleccionadas, [productoId]: talla });
  };

  return (
    <section id="productos" className="container py-5">
      <div className="text-center mb-5">
        <h2 className="display-6 fw-bold" style={{ color: 'var(--eco-verde-oscuro)' }}>
          Moda Amigable con la Tierra
        </h2>
        <p className="text-muted">Selecciona tu talla y apoya el comercio justo</p>
        <div className="w-25 mx-auto border-bottom border-3" style={{ borderColor: 'var(--eco-ocre)' }}></div>
      </div>

      {/* Filtros de Categorías */}
      <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
        {categorias.map((cat) => (
          <button
            key={cat}
            className={`btn px-4 py-2 text-capitalize rounded-pill fw-semibold ${
              categoriaActiva === cat ? 'btn-custom-primary' : 'btn-outline-secondary'
            }`}
            onClick={() => setCategoriaActiva(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grilla de Productos */}
      <div className="row g-4">
        {productosFiltrados.map((producto) => {
          const tallaActual = tallasSeleccionadas[producto.id] || producto.tallas[0];

          return (
            <div key={producto.id} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 card-producto border-0 shadow-sm rounded-3 overflow-hidden">
                <div style={{ height: '260px', overflow: 'hidden' }}>
                  <img src={producto.imagen} alt={producto.nombre} className="w-100 h-100 object-fit-cover" />
                </div>
                <div className="card-body d-flex flex-column p-4">
                  <h5 className="card-title fw-bold" style={{ color: 'var(--eco-verde-oscuro)' }}>
                    {producto.nombre}
                  </h5>
                  <p className="card-text text-muted flex-grow-1" style={{ fontSize: '0.9rem' }}>
                    {producto.descripcion.substring(0, 80)}...
                  </p>

                  {/* Selector Rápido de Talla */}
                  <div className="mb-3">
                    <label className="form-label text-muted small fw-semibold mb-1">Talla:</label>
                    <div className="d-flex gap-1">
                      {producto.tallas.map((talla) => (
                        <button
                          key={talla}
                          type="button"
                          className={`btn btn-sm ${
                            tallaActual === talla ? 'btn-custom-secondary fw-bold' : 'btn-outline-secondary'
                          }`}
                          style={{ padding: '2px 8px', fontSize: '0.8rem' }}
                          onClick={() => manejarCambioTalla(producto.id, talla)}
                        >
                          {talla}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <span className="fs-5 fw-bold">${producto.precio.toLocaleString('es-CL')}</span>
                    <div className="d-flex gap-2">
                      <button className="btn btn-sm btn-outline-secondary" onClick={() => onVerDetalles(producto)}>
                        Detalles
                      </button>
                      <button 
                        className="btn btn-sm btn-custom-primary" 
                        onClick={() => onAgregarAlCarrito(producto, tallaActual)}
                      >
                        Añadir 🛒
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}