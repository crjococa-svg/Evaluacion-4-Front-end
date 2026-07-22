import React, { useState } from 'react';
import './Navbar.css';

export default function Navbar({ totalItems, onCartClick }) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-custom-navbar sticky-top shadow-sm py-3">
      <div className="container">
        <a className="navbar-brand fw-bold d-flex align-items-center" href="#inicio">
          <span className="me-2"></span> EcoWear
        </a>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-expanded={menuAbierto}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${menuAbierto ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link text-white-50" href="#productos" onClick={() => setMenuAbierto(false)}>Colección</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white-50" href="#sostenibilidad" onClick={() => setMenuAbierto(false)}>Sostenibilidad</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white-50" href="#contacto" onClick={() => setMenuAbierto(false)}>Contacto</a>
            </li>
          </ul>
          
          <button 
            className="btn btn-outline-light position-relative d-flex align-items-center"
            onClick={onCartClick}
          >
            Mi Carrito
            {totalItems > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-custom-badge">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}