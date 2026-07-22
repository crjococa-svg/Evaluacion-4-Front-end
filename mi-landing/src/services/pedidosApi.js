const API_URL = "https://apiclases.inacode.cl/ropa_compras";

export const pedidosApi = {
  // Obtener todos los pedidos (READ_ALL)
  getPedidos: async () => {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Error al obtener los pedidos");
    const data = await res.json();
    return data.datos || []; // Extrae el array de 'datos' de la API
  },

  // Obtener un pedido por ID
  getPedidoById: async (id) => {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error("Error al obtener el pedido");
    const data = await res.json();
    return data.datos || data;
  },

  // Crear un nuevo pedido (CREATE)
  createPedido: async (pedidoData) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pedidoData),
    });
    if (!res.ok) throw new Error("Error al crear el pedido");
    return await res.json();
  },

  // Modificar un pedido existente (UPDATE)
  updatePedido: async (id, pedidoData) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pedidoData),
    });
    if (!res.ok) throw new Error("Error al actualizar el pedido");
    return await res.json();
  },

  // Eliminar un pedido (DELETE)
  deletePedido: async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Error al eliminar el pedido");
    return await res.json();
  },
};