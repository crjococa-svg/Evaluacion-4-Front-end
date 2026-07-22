import React from 'react';

export default function Footer() {
  return (
    <footer className="py-5 mt-5" style={{ backgroundColor: 'var(--eco-verde-oscuro)', color: 'var(--eco-arena)' }}>
      <div className="container text-center text-md-start">
        <div className="row">
          <div className="col-md-4 mb-4 mb-md-0">
            <h5 className="fw-bold text-custom-ocre mb-3">EcoWear Inc.</h5>
            <p className="text-white-50">
              Marca líder de indumentaria orgánica y sustentable en Chile. Comprometidos con el futuro.
            </p>
          </div>
          <div className="col-md-4 mb-4 mb-md-0">
            <h5 className="fw-bold text-white mb-3">Información Académica</h5>
            <ul className="list-unstyled text-white-50">
              <li>Sede: INACAP Renca</li>
              <li>Asignatura: Desarrollo Web Avanzado</li>
              <li>Evaluación: Final de Proyecto</li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5 className="fw-bold text-white mb-3">Filosofía</h5>
            <p className="text-white-50">
              “La naturaleza no hace nada en vano.” Viste de forma consciente, protege el mañana.
            </p>
          </div>
        </div>
        <hr className="my-4 border-light opacity-10" />
        <p className="text-center text-white-50 mb-0">
          © 2026 EcoWear Sostenible. Creado con React y Bootstrap 5.
        </p>
      </div>
    </footer>
  );
}