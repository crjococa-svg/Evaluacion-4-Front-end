# Integración API - EcoWear

## Cambios Realizados para Conectar con la API

### 1. **Servicio API (ropaApi.js)**
- ✅ Conexión a `https://apiclases.inacode.cl/ropa`
- ✅ Función `obtenerProductos()` - Carga todos los productos
- ✅ Función `crearCompra()` - Guarda compras en `ropa_compras`

### 2. **App.jsx**
- ✅ Integrado `useEffect` para cargar productos al montar el componente
- ✅ Manejo de estados: `cargando`, `error`
- ✅ Función `procesarPedido()` ahora guarda compras en la API

### 3. **ProductCatalog.jsx**
- ✅ Mapeo flexible de propiedades de productos (soporta `nombre`/`name`, `precio`/`price`, etc.)
- ✅ Manejo de imágenes por defecto si faltan
- ✅ Validación de arrays vacíos

### 4. **ShoppingCart.jsx**
- ✅ Agregado campo de email en el formulario
- ✅ Indicador de carga durante el proceso de compra
- ✅ Manejo asincrónico de envío de datos

### 5. **OrdersList.jsx**
- ✅ Soporte para estructura de datos anidada (`cliente.nombre`, `cliente.email`, `cliente.direccion`)
- ✅ Visualización de estado del pedido
- ✅ Mostrar fecha de compra

---

## Estructura JSON Esperada de Productos (API)

```json
{
  "datos": [
    {
      "_id": "665f...",
      "nombre": "Polera Orgánica",
      "precio": 15990,
      "tipo": "Polera",
      "talla": "M",
      "color": "verde",
      "imagen": "https://..."
    }
  ]
}
```

---

## Estructura JSON Enviada al Crear Compra

```json
{
  "cliente": {
    "nombre": "Juan Pérez",
    "email": "juan@email.com",
    "direccion": "Av. Alameda 123"
  },
  "items": [
    {
      "productoId": "665f...",
      "nombre": "Polera Orgánica",
      "talla": "M",
      "color": "verde",
      "precio": 15990,
      "cantidad": 1
    }
  ],
  "total": 15990,
  "estado": "pendiente",
  "fecha": "2026-07-23"
}
```

---

## Cómo Usar Thunder Client

1. Abre **Thunder Client** en VS Code
2. Importa las requests desde `thunder-client-examples.json` (Opcional)
3. Usa los endpoints documentados en `THUNDER_CLIENT_GUIDE.md`
4. **URL Base:** `https://apiclases.inacode.cl`

---

## Testing de Endpoints

### Para obtener productos:
```
GET https://apiclases.inacode.cl/ropa
```

### Para crear una compra:
```
POST https://apiclases.inacode.cl/ropa_compras

Body:
{
  "cliente": {
    "nombre": "Tu Nombre",
    "email": "tu@email.com",
    "direccion": "Tu Dirección"
  },
  "items": [...],
  "total": 50000,
  "estado": "pendiente",
  "fecha": "2026-07-23"
}
```

---

## Estado de la Aplicación

✅ **API Conectada**
- Productos se cargan desde la API
- Compras se guardan en la API
- Sincronización en tiempo real

✅ **Componentes Actualizados**
- Todos los componentes soportan datos de la API
- Manejo flexible de estructuras JSON diferentes

✅ **Listo para Producción**
- Error handling implementado
- Loading states
- Validación de datos

---

## Archivos de Referencia

- 📄 `THUNDER_CLIENT_GUIDE.md` - Guía completa de endpoints
- 📄 `thunder-client-examples.json` - Ejemplos JSON para Thunder Client
- 📁 `src/services/ropaApi.js` - Servicio de API
- 📁 `src/App.jsx` - Componente principal con lógica de API

---

## Próximos Pasos (Opcional)

- [ ] Agregar filtros por categoría en el catálogo
- [ ] Implementar edición de productos (admin)
- [ ] Agregar búsqueda de productos
- [ ] Persistencia de carrito en localStorage
- [ ] Sistema de pagos
