import React, { useState } from 'react';

export default function Features() {
  const [acordeonActivo, setAcordeonActivo] = useState(0);

  const compromisos = [
    {
      titulo: " Materiales 100% Orgánicos",
      contenido: "Utilizamos exclusivamente algodón cultivado orgánicamente, cáñamo de bajo impacto hídrico y lino biodegradable. Libres de pesticidas químicos y fertilizantes artificiales."
    },
    {
      titulo: " Comercio Justo (Fair Trade)",
      contenido: "Trabajamos estrechamente con artesanos y pequeños talleres locales bajo condiciones laborales dignas, seguras y con remuneraciones equitativas."
    },
    {
      titulo: " Envíos Cero Plástico",
      contenido: "Nuestros despachos se empaquetan en bolsas compostables a base de almidón de maíz que regresan a la tierra en menos de 180 días."
    }
  ];

  return (
    <section id="sostenibilidad" className="bg-white py-5 border-top border-bottom">
      <div className="container py-3">
        <div className="row align-items-center">
          <div className="col-lg-5 mb-4 mb-lg-0">
            <span className="text-uppercase fw-bold text-custom-ocre">Nuestra Filosofía</span>
            <h2 className="fw-bold mt-2" style={{ color: 'var(--eco-verde-oscuro)' }}>Moda Circular y Transparente</h2>
            <p className="text-muted mt-3">
              Creemos que vestir bien no debe costarle la salud a nuestro ecosistema. Por ello, garantizamos un ciclo de producción cerrado y amigable con el entorno.
            </p>
          </div>
          
          <div className="col-lg-7">
            <div className="accordion shadow-sm" id="sustainabilityAccordion">
              {compromisos.map((item, index) => (
                <div key={index} className="accordion-item border-0 mb-2 overflow-hidden rounded">
                  <button 
                    className="w-100 p-3 text-start border-0 d-flex justify-content-between align-items-center fw-semibold"
                    style={{
                      backgroundColor: acordeonActivo === index ? 'rgba(212, 163, 115, 0.15)' : '#f8f9fa',
                      color: 'var(--eco-verde-oscuro)',
                      transition: 'background 0.3s'
                    }}
                    onClick={() => setAcordeonActivo(acordeonActivo === index ? null : index)}
                  >
                    <span>{item.titulo}</span>
                    <span>{acordeonActivo === index ? '▲' : '▼'}</span>
                  </button>
                  
                  {acordeonActivo === index && (
                    <div className="accordion-body bg-light p-4" style={{ color: 'var(--eco-texto)' }}>
                      {item.contenido}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}