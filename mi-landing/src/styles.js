// ESTILOS COMPARTIDOS DE LA APLICACIÓN
export const styles = {
  navbar: { backgroundColor: '#1b804e', color: '#ffffff', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' },
  navMenu: { display: 'flex', alignItems: 'center', gap: '1rem' },
  btnNav: { background: 'transparent', border: 'none', color: '#e0f2fe', cursor: 'pointer', fontSize: '0.95rem' },
  btnNavActivo: { background: '#145c38', border: 'none', color: '#ffffff', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  hero: { backgroundColor: '#2d3748', backgroundImage: 'linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url("https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', textAlign: 'center', padding: '3.5rem 1.5rem' },
  heroTitulo: { color: '#ffffff', fontSize: '2rem', marginBottom: '0.8rem', textShadow: '2px 2px 4px rgba(0,0,0,0.8)' },
  heroSubtitulo: { color: '#f0f0f0', fontSize: '1rem', margin: 0, textShadow: '1px 1px 3px rgba(0,0,0,0.8)' },
  banner: { backgroundColor: '#ffffff', textAlign: 'center', padding: '0.8rem', borderBottom: '1px solid #e2e8f0' },
  seccionContenedor: { padding: '2rem 1rem', maxWidth: '1000px', margin: '0 auto' },
  gridProductos: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' },
  tarjetaProducto: { backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column' },
  imagenProducto: { width: '100%', height: '200px', objectFit: 'cover' },
  badgeTipo: { backgroundColor: '#e6f4ea', color: '#1b804e', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase' },
  precioText: { fontWeight: 'bold', color: '#1b804e', fontSize: '1.2rem', margin: '0.5rem 0' },
  btnAgregar: { backgroundColor: '#1b804e', color: '#ffffff', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', width: '100%' },
  itemCarrito: { display: 'flex', alignItems: 'center', gap: '1rem', backgroundColor: '#ffffff', padding: '0.8rem', borderRadius: '6px', marginBottom: '0.8rem', border: '1px solid #e2e8f0' },
  btnEliminar: { backgroundColor: '#e53e3e', color: '#ffffff', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' },
  totalBox: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff', padding: '1rem', borderRadius: '6px', fontWeight: 'bold', border: '1px solid #e2e8f0', marginTop: '1rem' },
  formCheckout: { backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', height: 'fit-content' },
  input: { width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' },
  tarjetaPedido: { backgroundColor: '#ffffff', padding: '1.2rem', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.03)' }
};
