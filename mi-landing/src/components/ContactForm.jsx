import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ nombre: '', email: '', mensaje: '' });
  const [formErrors, setFormErrors] = useState({});
  const [formEnviado, setFormEnviado] = useState(false);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (formErrors[name]) setFormErrors({ ...formErrors, [name]: '' });
  };

  const validarFormulario = (e) => {
    e.preventDefault();
    let errores = {};
    if (!formData.nombre.trim()) errores.nombre = "Por favor, ingresa tu nombre.";
    if (!formData.email.trim()) {
      errores.email = "El correo electrónico es obligatorio.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errores.email = "Ingresa un correo con formato válido.";
    }
    if (!formData.mensaje.trim()) errores.mensaje = "El mensaje no puede estar vacío.";

    if (Object.keys(errores).length === 0) {
      setFormEnviado(true);
      setFormData({ nombre: '', email: '', mensaje: '' });
      setTimeout(() => setFormEnviado(false), 4000);
    } else {
      setFormErrors(errores);
    }
  };

  return (
    <section id="contacto" className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6 bg-white p-5 rounded shadow-sm">
          <h3 className="fw-bold text-center mb-4" style={{ color: 'var(--eco-verde-oscuro)' }}>Escríbenos</h3>
          
          {formEnviado && (
            <div className="alert alert-success text-center border-0 mb-4" role="alert">
              🌱 ¡Mensaje enviado con éxito! Te responderemos muy pronto.
            </div>
          )}

          <form onSubmit={validarFormulario}>
            <div className="mb-3">
              <label htmlFor="nombre" className="form-label fw-semibold">Nombre Completo</label>
              <input 
                type="text" 
                className={`form-control ${formErrors.nombre ? 'is-invalid' : ''}`}
                id="nombre" name="nombre" value={formData.nombre} onChange={manejarCambio}
              />
              {formErrors.nombre && <div className="invalid-feedback">{formErrors.nombre}</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label fw-semibold">Correo Electrónico</label>
              <input 
                type="email" 
                className={`form-control ${formErrors.email ? 'is-invalid' : ''}`}
                id="email" name="email" value={formData.email} onChange={manejarCambio}
              />
              {formErrors.email && <div className="invalid-feedback">{formErrors.email}</div>}
            </div>

            <div className="mb-4">
              <label htmlFor="mensaje" className="form-label fw-semibold">Mensaje</label>
              <textarea 
                className={`form-control ${formErrors.mensaje ? 'is-invalid' : ''}`}
                id="mensaje" name="mensaje" rows="4" value={formData.mensaje} onChange={manejarCambio}
              ></textarea>
              {formErrors.mensaje && <div className="invalid-feedback">{formErrors.mensaje}</div>}
            </div>

            <button type="submit" className="btn btn-custom-primary w-100 py-3 fw-bold">
              Enviar Mensaje Ecológico
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}