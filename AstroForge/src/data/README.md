# Data - Datos Estáticos del Sitio

Este directorio contiene los datos estáticos estructurados del sitio web, incluyendo contenido, configuraciones y schemas de datos utilizados en las diferentes páginas y componentes.

## Archivo Principal

### `index.ts`

Punto de entrada principal que exporta todos los datos estructurados del sitio:

- **Contenido de páginas**: Datos para home, about, services, clients
- **Configuraciones**: Metadatos, SEO, configuraciones globales
- **Schemas**: Estructuras de datos tipadas para el contenido
- **Assets importados**: Referencias a imágenes e iconos

## Estructura de Datos

### Contenido Principal (`mainContentData`)

```typescript
export const mainContentData = {
  home: {
    id: 1,
    title: {rendered: string},
    acf: {subtitle: string},
    featured_images: {thumbnail: ImageData},
    content: {rendered: string}
  },
  about: {
    /* estructura similar */
  },
  services: {
    /* estructura similar */
  },
  clients: {
    /* estructura similar */
  }
}
```

### Tipos de Datos Manejados

#### Páginas del Sitio

- **Home**: Contenido principal, hero, servicios destacados
- **About**: Información de la empresa, misión, visión, valores
- **Services**: Catálogo de servicios con descripciones e iconos
- **Clients**: Portfolio de clientes y casos de éxito

#### Metadatos y SEO

- **Títulos y descripciones**: Para cada página
- **Imágenes destacadas**: OG images, thumbnails
- **Structured data**: Esquemas para SEO

## Uso en Componentes

### Importación

```astro
---
import { mainContentData } from '@/data';

// Acceder a datos específicos
const homeData = mainContentData.home;
const aboutData = mainContentData.about;
---

<h1>{homeData.title.rendered}</h1>
<p>{homeData.acf.subtitle}</p>
```

### Tipado TypeScript

```typescript
// Los datos están tipados para autocompletado y validación
interface PageData {
  id: number
  title: {rendered: string}
  acf: {subtitle: string}
  featured_images: ImageData
  content: {rendered: string}
}
```

## Ventajas del Enfoque

### 🚀 **Performance**

- **Static Generation**: Datos pre-compilados en build time
- **No API calls**: Contenido servido directamente desde el bundle
- **Cache friendly**: Datos estáticos cacheables por CDN

### 🛠️ **Desarrollo**

- **Type Safety**: Autocompletado y validación en desarrollo
- **Single Source**: Un lugar para todo el contenido del sitio
- **Easy Updates**: Modificaciones centralizadas de contenido

### 📱 **SEO Optimizado**

- **Server-side rendering**: Contenido disponible inmediatamente
- **Structured data**: Esquemas organizados para buscadores
- **Meta tags**: Información SEO estructurada

## Organización de Contenido

### Estructura por Secciones

```typescript
// Cada sección tiene su propio namespace
const contentData = {
  home: {
    /* datos de inicio */
  },
  about: {
    /* datos sobre nosotros */
  },
  services: {
    /* datos de servicios */
  },
  clients: {
    /* datos de clientes */
  },
  contact: {
    /* datos de contacto */
  }
}
```

### Integración con Assets

```typescript
// Importación de assets referenciados
import {
  serviceIcon1,
  electricIcon,
  bgServices,
  logoSaesa
} from '@/assets/images'

// Uso en datos
export const servicesData = {
  electrical: {
    icon: electricIcon,
    background: bgServices
    // ...
  }
}
```

## Mejores Prácticas

### 📝 **Mantenimiento de Contenido**

1. **Estructura consistente**: Mantener el mismo formato para todas las páginas
2. **Validación de tipos**: Usar interfaces TypeScript para validar estructura
3. **Documentación**: Comentar secciones complejas de datos
4. **Modularización**: Separar en archivos si el contenido crece mucho

### 🔧 **Actualización de Datos**

```typescript
// Ejemplo de estructura expandible
export const dynamicContent = {
  ...staticContent,
  // Permite extensión sin modificar el core
  customizations: {
    // Personalizaciones específicas
  }
}
```

### 🎯 **Futuras Migraciones**

- **CMS Integration**: Estructura compatible con headless CMS
- **API Integration**: Fácil migración a datos dinámicos
- **i18n Support**: Preparado para internacionalización

## Troubleshooting

### Problemas Comunes

- **Build errors**: Verificar que todas las imágenes importadas existan
- **Type errors**: Validar que la estructura coincida con las interfaces
- **Missing content**: Asegurar que todos los campos requeridos estén presentes

### Debug Tips

```typescript
// Validar estructura de datos en desarrollo
if (import.meta.env.DEV) {
  console.log('Content data structure:', mainContentData)
}
```
