import { guardarPedido } from '../services/pedidosApi';

const handleFinalizarCompra = async () => {
  if (cart.length === 0) return alert("El carrito está vacío");

  const nuevaCompra = {
    id: Date.now(),
    fecha: new Date().toLocaleDateString(),
    items: cart,
    total: totalPrecio
  };

  await guardarPedido(nuevaCompra);
  
  // Limpiar carrito local
  setCart([]);
  alert("¡Compra realizada con éxito!");
};