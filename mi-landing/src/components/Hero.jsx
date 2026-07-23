import React from 'react';

export default function Hero() {
  return (
    <section style={{
      padding: '4rem 1.5rem',
      textAlign: 'center',
      background: 'linear-gradient(180deg, rgba(34,193,195,0.1), rgba(253,187,45,0.05))',
      color: '#0f172a'
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <p style={{ margin: 0, fontSize: '0.95rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#0f172a99' }}>
          Moda sostenible para un mundo mejor
        </p>
        <h1 style={{ margin: '1rem 0', fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.05 }}>
          Descubre ropa ecológica con estilo y conciencia
        </h1>
        <p style={{ margin: '1rem auto 0', maxWidth: '700px', color: '#334155', fontSize: '1rem', lineHeight: 1.75 }}>
          Elige prendas hechas con materiales reciclados y procesos responsables. Navega el catálogo, arma tu carrito y crea un pedido sin salir de casa.
        </p>
      </div>
    </section>
  );
}
