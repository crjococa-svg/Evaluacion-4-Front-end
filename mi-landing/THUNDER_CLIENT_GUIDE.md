# Guía Thunder Client para API de Ropa

## Configuración de la API

**Base URL:** `https://apiclases.inacode.cl`

---

## Endpoints Disponibles

### 1. OBTENER TODOS LOS PRODUCTOS
- **Método:** GET
- **URL:** `https://apiclases.inacode.cl/ropa`
- **Descripción:** Obtiene la lista de todos los productos disponibles
- **Headers:** 
  - Content-Type: application/json

**Respuesta esperada:**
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

### 2. OBTENER UN PRODUCTO POR ID
- **Método:** GET
- **URL:** `https://apiclases.inacode.cl/ropa/:id`
- **Descripción:** Obtiene los detalles de un producto específico
- **Ejemplo:** `https://apiclases.inacode.cl/ropa/665f1234567890abc`

**Respuesta esperada:**
```json
{
  "_id": "665f...",
  "nombre": "Polera Orgánica",
  "precio": 15990,
  "tipo": "Polera",
  "talla": "M",
  "color": "verde",
  "imagen": "https://..."
}
```

---

### 3. CREAR UN PRODUCTO
- **Método:** POST
- **URL:** `https://apiclases.inacode.cl/ropa`
- **Headers:** 
  - Content-Type: application/json

**Body (JSON):**
```json
{
  "nombre": "Pantalón Ecológico",
  "precio": 29990,
  "tipo": "Pantalón",
  "talla": "32",
  "color": "azul",
  "imagen": "https://example.com/image.jpg"
}
```

---

### 4. ACTUALIZAR UN PRODUCTO
- **Método:** PUT
- **URL:** `https://apiclases.inacode.cl/ropa/:id`
- **Headers:** 
  - Content-Type: application/json

**Body (JSON):**
```json
{
  "nombre": "Pantalón Ecológico Actualizado",
  "precio": 32990,
  "tipo": "Pantalón",
  "talla": "32",
  "color": "gris",
  "imagen": "https://example.com/new-image.jpg"
}
```

---

### 5. ELIMINAR UN PRODUCTO
- **Método:** DELETE
- **URL:** `https://apiclases.inacode.cl/ropa/:id`
- **Headers:** 
  - Content-Type: application/json

**Respuesta esperada:**
```json
{
  "mensaje": "Producto eliminado exitosamente"
}
```

---

### 6. CREAR UNA COMPRA (COLECCIÓN SECUNDARIA)
- **Método:** POST
- **URL:** `https://apiclases.inacode.cl/ropa_compras`
- **Headers:** 
  - Content-Type: application/json

**Body (JSON):**
```json
{
  "cliente": {
    "nombre": "Camila Rojas",
    "email": "camila@correo.com",
    "direccion": "Los Aromos 45"
  },
  "items": [
    {
      "productoId": "665f1234567890abc",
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

**Respuesta esperada:**
```json
{
  "_id": "667a5678...",
  "cliente": {
    "nombre": "Camila Rojas",
    "email": "camila@correo.com",
    "direccion": "Los Aromos 45"
  },
  "items": [...],
  "total": 15990,
  "estado": "pendiente",
  "fecha": "2026-07-23"
}
```

---

## Pasos para Usar en Thunder Client

1. **Descargar Thunder Client** desde VS Code Extensions (si no lo tienes)
2. **Abrir Thunder Client** en VS Code
3. **Crear una nueva pestaña** con el ícono "+"
4. **Copiar la URL** del endpoint deseado
5. **Seleccionar el método** (GET, POST, PUT, DELETE)
6. **Agregar Headers** si es necesario
7. **Agregar el Body** para POST/PUT (en formato JSON)
8. **Click en "Send"** para hacer la solicitud

---

## Integración con la Aplicación Web

La aplicación web ya está conectada con estos endpoints:
- Los productos se cargan automáticamente desde `GET /ropa`
- Las compras se guardan en `POST /ropa_compras` cuando completas el checkout
- El carrito se sincroniza con la API

**¡La aplicación está lista para usar con Thunder Client!**
