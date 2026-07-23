import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPedido, actualizarPedido } from '../services/pedidosApi';
import PedidoForm from '../components/PedidoForm';

export default function EditarPedido() {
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

    const handleActualizar = async (datos) => {
        try {
            await actualizarPedido(id, datos);
            navigate('/ver');
        } catch (err) {
            setError(err.message || 'Error al actualizar pedido');
        }
    };

    if (cargando) return <div className="text-center py-5"><div className="spinner-border text-success"></div></div>;
    if (error) return <div className="container my-4"><div className="alert alert-danger">{error}</div></div>;

    return (
        <div className="container my-4 col-md-8 col-lg-6">
            <h2 className="mb-4">Editar Pedido #{id}</h2>
            <PedidoForm initialData={pedido} onSubmit={handleActualizar} textoBoton="Guardar Cambios" />
        </div>
    );
}