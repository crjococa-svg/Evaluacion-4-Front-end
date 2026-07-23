// src/services/pedidosApi.js

const BASE_URL = 'https://apiclases.inacode.cl/pedidos';

// Obtener todos los pedidos/compras
export async function getPedidos() {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error('Error al cargar pedidos de EcoWear');
    const data = await res.json();
    return data.pedidos;
}

// Crear un nuevo pedido desde EcoWear
export async function crearPedido(nuevoPedido) {
    const res = await fetch(BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoPedido),
    });
    if (!res.ok) throw new Error('Error al registrar compra en EcoWear');
    return res.json();
}