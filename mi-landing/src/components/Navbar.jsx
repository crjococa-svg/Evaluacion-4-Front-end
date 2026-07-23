import React from 'react';
import { styles } from '../styles';

export default function Navbar({ vistaActual, onCambiarVista, cantidadCarrito, cantidadPedidos }) {
  return (
    <nav style={styles.navbar}>
      <h2 style={{ margin: 0, fontSize: '1.4rem' }}>Gestión de Pedidos</h2>
      <div style={styles.navMenu}>
        <button 
          style={vistaActual === 'productos' ? styles.btnNavActivo : styles.btnNav} 
          onClick={() => onCambiarVista('productos')}
        >
          Nuestros Productos
        </button>

        <button 
          style={vistaActual === 'carrito' ? styles.btnNavActivo : styles.btnNav} 
          onClick={() => onCambiarVista('carrito')}
        >
          🛒 Carrito ({cantidadCarrito})
        </button>

        <button 
          style={vistaActual === 'pedidos' ? styles.btnNavActivo : styles.btnNav} 
          onClick={() => onCambiarVista('pedidos')}
        >
          📋 Pedidos Realizados ({cantidadPedidos})
        </button>
      </div>
    </nav>
  );
}