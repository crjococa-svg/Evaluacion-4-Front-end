import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCatalog from './components/ProductCatalog';
import ShoppingCart from './components/ShoppingCart';
import OrdersList from './components/OrdersList';
import { crearCompra, obtenerProductos } from './services/ropaApi';

// Productos locales (catálogo de EcoWear)
const PRODUCTOS_INICIALES = [
  {
    id: 1,
    nombre: 'Polera de Algodón Orgánico',
    tipo: 'Polera',
    talla: 'M',
    color: 'Blanco',
    precio: 25000,
    imagen: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 2,
    nombre: 'Pantalón Reciclado Ecovida',
    tipo: 'Pantalón',
    talla: '42',
    color: 'Negro',
    precio: 38000,
    imagen: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 3,
    nombre: 'Vestido Sustentable de Lino',
    tipo: 'Vestido',
    talla: 'S',
    color: 'Beige',
    precio: 45000,
    imagen: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 4,
    nombre: 'Casaca Eco',
    tipo: 'Casaca',
    talla: 'L',
    color: 'Azul',
    precio: 52000,
    imagen: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&auto=format&fit=crop&q=80'
  }
];

export default function App() {
  const [vistaActual, setVistaActual] = useState('productos'); // 'productos' | 'carrito' | 'pedidos'
  const [productos] = useState(PRODUCTOS_INICIALES);
  const [carrito, setCarrito] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Cargar compras desde la API al montar el componente
  useEffect(() => {
    const cargarCompras = async () => {
      try {
        setCargando(true);
        const data = await obtenerProductos();
        // Los datos devueltos son compras (ropa_compras), no productos
        if (Array.isArray(data)) {
          setPedidos(data);
        }
        setError(null);
      } catch (err) {
        console.error('Error al cargar compras:', err);
        // No mostrar error porque es opcional cargar compras previas
      } finally {
        setCargando(false);
      }
    };

    cargarCompras();
  }, []);

  // Funciones para manipular el carrito
  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  const eliminarDelCarrito = (indexAEliminar) => {
    setCarrito(carrito.filter((_, index) => index !== indexAEliminar));
  };

  // Guardar pedido al completar formulario
  const procesarPedido = async (datosCliente, items, total) => {
    try {
      const nuevoPedido = {
        cliente: {
          nombre: datosCliente.cliente,
          email: datosCliente.email || 'no-especificado@email.com',
          direccion: datosCliente.direccion
        },
        items: items.map(item => ({
          productoId: item.id || item.productoId,
          nombre: item.nombre,
          talla: item.talla || 'Única',
          color: item.color || 'Sin color',
          precio: item.precio,
          cantidad: 1
        })),
        total: total,
        estado: 'pendiente',
        fecha: new Date().toISOString().split('T')[0]
      };

      // Guardar en la API
      const respuesta = await crearCompra(nuevoPedido);
      console.log('Compra creada en API:', respuesta);

      // Agregar a la lista local de pedidos
      setPedidos([{ id: Date.now(), ...nuevoPedido }, ...pedidos]);
      setCarrito([]);
      setVistaActual('pedidos');
    } catch (err) {
      console.error('Error al procesar pedido:', err);
      setError('Error al guardar la compra. Por favor, intenta de nuevo.');
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', color: '#333', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      
      {/* NAVEGACIÓN PRINCIPAL */}
      <Navbar 
        vistaActual={vistaActual}
        onCambiarVista={setVistaActual}
        cantidadCarrito={carrito.length}
        cantidadPedidos={pedidos.length}
      />

      {/* MENSAJE DE ERROR */}
      {error && (
        <div style={{ backgroundColor: '#fee', padding: '1rem', textAlign: 'center', color: '#c33', fontWeight: 'bold' }}>
          {error}
        </div>
      )}

      {/* INDICADOR DE CARGA */}
      {cargando ? (
        <div style={{ textAlign: 'center', padding: '3rem', fontSize: '1.2rem', color: '#666' }}>
          Cargando productos...
        </div>
      ) : (
        <>
          {/* VISTA 1: CATÁLOGO DE PRODUCTOS */}
          {vistaActual === 'productos' && (
            <ProductCatalog 
              productos={productos}
              onAgregarAlCarrito={agregarAlCarrito}
            />
          )}

          {/* VISTA 2: DETALLE Y CHECKOUT DEL CARRITO */}
          {vistaActual === 'carrito' && (
            <ShoppingCart 
              carrito={carrito}
              onEliminarDelCarrito={eliminarDelCarrito}
              onProcesarPedido={procesarPedido}
              onVerProductos={() => setVistaActual('productos')}
            />
          )}

          {/* VISTA 3: PEDIDOS REALIZADOS */}
          {vistaActual === 'pedidos' && (
            <OrdersList pedidos={pedidos} />
          )}
        </>
      )}

    </div>
  );
}