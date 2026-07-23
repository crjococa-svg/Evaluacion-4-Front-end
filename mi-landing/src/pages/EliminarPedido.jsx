import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPedido, eliminarPedido } from '../services/pedidosApi';

export default function EliminarPedido() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [pedido, setPedido] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        getPedido(id)
            .then(setPedido)
            .catch((err) => setError(err.message))
            .finally(() => setCargando(false));
    }, [id]);

    const handleEliminar = async () => {
        try {
            await eliminarPedido(id);
            navigate('/ver');
        } catch (err) {
            setError(err.message || 'Error al eliminar el pedido');
        }
    };

    if (cargando) return <div className="text-center py-5"><div className="spinner-border text-success"></div></div>;

    return (
        <div className="container my-4 col-md-8 col-lg-6">
            <div className="card border-danger shadow-sm p-4">
                <h3 className="text-danger mb-3">
                    <i className="bi bi-exclamation-triangle me-2"></i>Confirmar Eliminación
                </h3>
                {error && <div className="alert alert-danger">{error}</div>}
                <p>¿Estás seguro de que deseas eliminar el pedido <strong>#{id}</strong>?</p>
                {pedido && (
                    <div className="bg-light p-3 rounded mb-3">
                        <p className="mb-1"><strong>Cliente:</strong> {pedido.client || pedido.cliente}</p>
                        <p className="mb-0"><strong>Producto:</strong> {pedido.producto || pedido.descripcion}</p>
                    </div>
                )}
                <div className="d-flex justify-content-end gap-2">
                    <button className="btn btn-secondary" onClick={() => navigate('/ver')}>
                        Cancelar
                    </button>
                    <button className="btn btn-danger" onClick={handleEliminar}>
                        Eliminar Definitivamente
                    </button>
                </div>
            </div>
        </div>
    );
}