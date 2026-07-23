import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { crearPedido, getPedidos, obtenerSiguienteId } from '../services/pedidosApi';
import PedidoForm from '../components/PedidoForm';

export default function AgregarPedido() {
    const navigate = useNavigate();
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(false);

    const handleAgregar = async (datos) => {
        setCargando(true);
        setError(null);
        try {
            const listaActual = await getPedidos().catch(() => []);
            const nuevoId = obtenerSiguienteId(listaActual);
            const nuevoPedido = { idPedido: nuevoId, ...datos };
            await crearPedido(nuevoPedido);
            navigate('/ver');
        } catch (err) {
            setError(err.message || 'Error al agregar pedido');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="container my-4 col-md-8 col-lg-6">
            <h2 className="mb-4">Agregar Nuevo Pedido</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            {cargando ? (
                <div className="text-center py-4">
                    <div className="spinner-border text-success"></div>
                </div>
            ) : (
                <PedidoForm onSubmit={handleAgregar} textoBoton="Crear Pedido" />
            )}
        </div>
    );
}