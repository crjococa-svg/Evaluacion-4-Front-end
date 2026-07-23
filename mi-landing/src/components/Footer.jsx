import React from 'react';

export default function Footer() {
  return (
    <footer style={{
      padding: '2rem 1.5rem',
      marginTop: '2rem',
      textAlign: 'center',
      backgroundColor: '#0f172a',
      color: '#f8fafc'
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <p style={{ margin: 0, fontSize: '0.9rem', color: '#cbd5e1' }}>
          EcoWear © {new Date().getFullYear()}. Hecho con amor por la moda sostenible.
        </p>
        <p style={{ margin: '0.75rem 0 0', fontSize: '0.85rem', color: '#94a3b8' }}>
          Visita nuestras secciones para ver productos, carrito y pedidos. Ajusta estilos desde los componentes `Hero` y `Footer`.
        </p>
      </div>
    </footer>
  );
}
