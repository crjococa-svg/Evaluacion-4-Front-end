import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-custom-navbar sticky-top shadow-sm py-3">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <span className="me-2"></span> EcoWear Admin
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item">
              <Link className={`nav-link ${location.pathname === '/' ? 'active fw-bold' : ''}`} to="/">
                  Ver Compras
              </Link>
            </li>
            <li className="nav-item">
              <Link className="btn btn-custom-secondary btn-sm px-3 my-auto fw-bold" to="/agregar">
                Nueva Compra
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}