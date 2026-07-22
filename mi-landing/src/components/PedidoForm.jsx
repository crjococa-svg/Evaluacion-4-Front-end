import React, { useState, useEffect } from 'react';

export default function PedidoForm({ pedidoInicial, onSubmit, tituloBoton }) {
  const [cliente, setCliente] = useState({ nombre: '', email: '', direccion: '' });
  const [items, setItems] = useState([
    { productoId: '665f1001', nombre: 'Polera Orgánica Terra', talla: 'M', color: 'verde', precio: 24990, cantidad: 1 }
  ]);
  const [estado, setEstado] = useState('pendiente');

  useEffect(() => {
    if (pedidoInicial) {
      if (pedidoInicial.cliente) setCliente(pedidoInicial.cliente);
      if (pedidoInicial.items) setItems(pedidoInicial.items);
      if (pedidoInicial.estado) setEstado(pedidoInicial.estado);
    }
  }, [pedidoInicial]);

  // Manejo de Items Embebidos
  const agregarItem = () => {
    setItems([...items, { productoId: '665f1002', nombre: 'Pantalón Cáñamo', talla: 'L', color: 'ocre', precio: 45990, cantidad: 1 }]);
  };

  const eliminarItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const actualizarItem = (index, campo, valor) => {
    const nuevosItems = [...items];
    nuevosItems[index][campo] = campo === 'precio' || campo === 'cantidad' ? Number(valor) : valor;
    setItems(nuevosItems);
  };

  const totalCalculado = items.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      cliente,
      items,
      total: totalCalculado,
      estado,
      fecha: new Date().toISOString().split('T')[0]
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow-sm">
      <h5 className="fw-bold mb-3" style={{ color: 'var(--eco-verde-oscuro)' }}>Datos del Cliente</h5>
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <label className="form-label">Nombre</label>
          <input
            type="text"
            className="form-control"
            required
            value={cliente.nombre}
            onChange={(e) => setCliente({ ...cliente, nombre: e.target.value })}
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            required
            value={cliente.email}
            onChange={(e) => setCliente({ ...cliente, email: e.target.value })}
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Dirección</label>
          <input
            type="text"
            className="form-control"
            required
            value={cliente.direccion}
            onChange={(e) => setCliente({ ...cliente, direccion: e.target.value })}
          />
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0" style={{ color: 'var(--eco-verde-oscuro)' }}>Prendas (Subdocumentos Embebidos)</h5>
        <button type="button" className="btn btn-sm btn-outline-success" onClick={agregarItem}>
            Agregar Otra Prenda
        </button>
      </div>

      {items.map((item, index) => (
        <div key={index} className="row g-2 mb-3 align-items-center p-3 bg-light rounded border">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Nombre producto"
              value={item.nombre}
              onChange={(e) => actualizarItem(index, 'nombre', e.target.value)}
            />
          </div>
          <div className="col-md-2">
            <select
              className="form-select form-select-sm"
              value={item.talla}
              onChange={(e) => actualizarItem(index, 'talla', e.target.value)}
            >
              <option value="S">Talla S</option>
              <option value="M">Talla M</option>
              <option value="L">Talla L</option>
              <option value="XL">Talla XL</option>
            </select>
          </div>
          <div className="col-md-2">
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Color"
              value={item.color}
              onChange={(e) => actualizarItem(index, 'color', e.target.value)}
            />
          </div>
          <div className="col-md-2">
            <input
              type="number"
              className="form-control form-control-sm"
              placeholder="Precio"
              value={item.precio}
              onChange={(e) => actualizarItem(index, 'precio', e.target.value)}
            />
          </div>
          <div className="col-md-2">
            <input
              type="number"
              className="form-control form-control-sm"
              placeholder="Cant"
              value={item.cantidad}
              onChange={(e) => actualizarItem(index, 'cantidad', e.target.value)}
            />
          </div>
          <div className="col-md-1 text-end">
            {items.length > 1 && (
              <button type="button" className="btn btn-sm btn-danger" onClick={() => eliminarItem(index)}>
                🗑️
              </button>
            )}
          </div>
        </div>
      ))}

      <div className="row mt-4 align-items-center">
        <div className="col-md-6">
          <label className="form-label fw-bold">Estado de la Compra:</label>
          <select className="form-select" value={estado} onChange={(e) => setEstado(e.target.value)}>
            <option value="pendiente">Pendiente</option>
            <option value="completado">Completado</option>
            <option value="cancelado">Cancelado</option>
          </select>
        </div>
        <div className="col-md-6 text-end">
          <h4 className="fw-bold">Total: <span className="text-custom-ocre">${totalCalculado.toLocaleString('es-CL')}</span></h4>
        </div>
      </div>

      <button type="submit" className="btn btn-custom-primary w-100 py-3 fw-bold mt-4">
        {tituloBoton}
      </button>
    </form>
  );
}