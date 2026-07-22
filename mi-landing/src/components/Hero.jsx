import React from 'react';

export default function Hero() {
  return (
    <>
      <header id="inicio" className="hero-section text-center position-relative overflow-hidden">
        {/* Inline background style to combine fallback color, gradient and Unsplash free copyright image */}
        <div 
          className="py-5 d-flex align-items-center justify-content-center"
          style={{
            background: "linear-gradient(rgba(45, 58, 34, 0.75), rgba(45, 58, 34, 0.75)), url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1920&q=80') no-repeat center center",
            backgroundSize: "cover",
            minHeight: "450px",
            color: "var(--eco-arena)"
          }}
        >
          <div className="container px-4">
            <h1 className="display-4 fw-bold mb-3">
              Viste el Cambio que el Planeta Necesita
            </h1>
            <p className="lead fs-4 mb-4 text-light opacity-90">
              Moda ética, biodegradable y de comercio justo. Confeccionada con respeto al medio ambiente.
            </p>
            <a href="#productos" className="btn btn-custom-secondary btn-lg px-5 py-3 fw-bold shadow-sm">
              Ver Colección Sostenible
            </a>
          </div>
        </div>
      </header>

      {/* Franja de Promociones */}
      <section className="bg-white py-4 shadow-sm border-bottom">
        <div className="container text-center">
          <span className="badge bg-custom-secondary mb-2 px-3 py-2 text-uppercase">Promo Activa</span>
          <h4 className="fw-semibold mb-0" style={{ color: 'var(--eco-verde-oscuro)' }}>
            Usa el código <strong className="text-custom-ocre">ECOVIDA</strong> para un 15% de descuento adicional.
          </h4>
        </div>
      </section>
    </>
  );
}