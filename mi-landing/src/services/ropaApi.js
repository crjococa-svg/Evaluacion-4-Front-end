// Endpoint base para EcoWear en apiclases.inacode.cl
const API_URL = "https://apiclases.inacode.cl/ropa"; 

// 1. Obtener la lista de productos/ropa
export const obtenerProductos = async () => {
  try {
    const respuesta = await fetch(API_URL);
    if (!respuesta.ok) throw new Error('Error en la API');
    
    const data = await respuesta.json();
    console.log('Respuesta de la API:', data);
    
    // Manejar ambas estructuras de respuesta
    if (Array.isArray(data)) {
      return data; // Si es un array directo
    } else if (data.datos && Array.isArray(data.datos)) {
      return data.datos; // Si está bajo la propiedad "datos"
    } else if (data.data && Array.isArray(data.data)) {
      return data.data; // Si está bajo la propiedad "data"
    } else {
      console.warn('Estructura de datos no esperada:', data);
      return [];
    }
  } catch (error) {
    console.error('Error al obtener productos:', error);
    return [];
  }
};

// 2. Guardar una compra realizada desde el carrito
export const crearCompra = async (datosCompra) => {
  try {
    const respuesta = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datosCompra),
    });
    
    if (!respuesta.ok) throw new Error('Error al crear compra');
    
    const data = await respuesta.json();
    console.log('Compra creada:', data);
    return data;
  } catch (error) {
    console.error('Error al crear compra:', error);
    throw error;
  }
};