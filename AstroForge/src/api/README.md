# API Services - Directorio API

Este directorio contiene todos los servicios y conexiones API utilizados en la aplicación para obtener datos externos y gestionar comunicaciones con servicios backend.

## Archivos Principales

### 📡 `wordpress.ts`

Servicio para la integración con WordPress CMS

- **Funcionalidad**: Conexión con WordPress REST API
- **Endpoints**: Posts, páginas, medios, categorías
- **Autenticación**: Manejo de tokens y credenciales
- **Cache**: Implementación de caché para optimizar rendimiento

### 🛠️ `services.ts`

Servicios generales de la aplicación

- **Funcionalidad**: Servicios principales del negocio
- **APIs externas**: Integraciones con terceros
- **Validación**: Validación de datos de entrada
- **Error handling**: Manejo centralizado de errores

### 📚 `examples.ts`

Ejemplos y datos de prueba

- **Funcionalidad**: Datos mock para desarrollo
- **Testing**: Datos para pruebas unitarias
- **Desarrollo**: Fallbacks cuando APIs no están disponibles
- **Documentación**: Ejemplos de estructura de datos

## Patrones de Uso

### Configuración Base

```typescript
// Configuración típica de servicio
const API_BASE_URL = import.meta.env.PUBLIC_API_URL
const API_KEY = import.meta.env.API_KEY

const apiClient = {
  baseURL: API_BASE_URL,
  headers: {
    Authorization: `Bearer ${API_KEY}`,
    'Content-Type': 'application/json'
  }
}
```

### Manejo de Errores

```typescript
try {
  const response = await fetch(endpoint)
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }
  return await response.json()
} catch (error) {
  console.error('API Error:', error)
  throw error
}
```

### Caché y Optimización

```typescript
// Implementar caché para reducir llamadas API
const cache = new Map()
const getCachedData = (key: string) => {
  if (cache.has(key)) {
    return cache.get(key)
  }
  // Fetch data and cache it
}
```

## Variables de Entorno

Configurar las siguientes variables en `.env`:

```env
# WordPress API
PUBLIC_WP_API_URL=https://tu-sitio-wordpress.com/wp-json/wp/v2
WP_USERNAME=tu-usuario
WP_APPLICATION_PASSWORD=tu-password

# APIs Externas
PUBLIC_API_URL=https://api.ejemplo.com
API_KEY=tu-api-key
```

## Tipos de Datos

### WordPress

```typescript
interface WordPressPost {
  id: number
  title: {rendered: string}
  content: {rendered: string}
  featured_media: number
  categories: number[]
  tags: number[]
}
```

### Respuestas API

```typescript
interface ApiResponse<T> {
  data: T
  status: 'success' | 'error'
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
  }
}
```

## Mejores Prácticas

1. **Tipado fuerte**: Usar TypeScript para todas las respuestas API
2. **Manejo de errores**: Implementar manejo robusto de errores
3. **Caché inteligente**: Cachear datos para mejorar rendimiento
4. **Retry logic**: Implementar reintentos para APIs inestables
5. **Rate limiting**: Respetar límites de tasa de APIs
6. **Seguridad**: Nunca exponer credenciales en el frontend

## Testing

```typescript
// Ejemplo de test para servicio API
describe('WordPress Service', () => {
  it('should fetch posts correctly', async () => {
    const posts = await wordpressService.getPosts()
    expect(posts).toBeDefined()
    expect(Array.isArray(posts)).toBe(true)
  })
})
```

## Troubleshooting

### Problemas Comunes

- **CORS**: Configurar headers apropiados en el servidor
- **Rate Limiting**: Implementar delays entre requests
- **Timeout**: Configurar timeouts apropiados
- **Authentication**: Verificar tokens y credenciales
