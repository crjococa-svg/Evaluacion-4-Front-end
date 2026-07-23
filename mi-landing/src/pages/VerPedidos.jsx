import { useState, useEffect } from 'react';
import { getPedidos } from '../services/pedidosApi';

export default function VerPedidos() {
    const [compras, setCompras] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        getPedidos()
            .then((data) => setCompras(data))
            .catch((err) => console.error(err))
            .finally(() => setCargando(false));
    }, []);

    if (cargando) return <p className="text-center mt-5">Cargando catálogo EcoWear...</p>;

    return (
        <div className="container mt-4">
            <h2>📦 Pedidos Realizados en EcoWear</h2>
            <div className="row mt-3">
                {compras.map((item) => (
                    <div className="col-md-4 mb-3" key={item.idPedido || item.id}>
                        <div className="card shadow-sm border-success">
                            <div className="card-body">
                                <h5 className="card-title text-success">{item.producto}</h5>
                                <p className="card-text"><strong>Cliente:</strong> {item.client}</p>
                                <p className="card-text"><strong>Total:</strong> ${item.monto}</p>
                                <span className="badge bg-success">{item.estado}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}