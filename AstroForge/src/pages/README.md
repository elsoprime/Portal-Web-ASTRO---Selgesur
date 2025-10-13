# Pages - Sistema de Rutas

Este directorio contiene todas las páginas de la aplicación. En Astro, cada archivo `.astro` en este directorio se convierte automáticamente en una ruta accesible.

## Estructura de Rutas

### 🏠 Páginas Principales

#### `index.astro` → `/`

- **Página principal**: Landing page del sitio
- **Funcionalidad**: Presentación general de la empresa
- **Componentes**: Hero, servicios destacados, clientes, contacto

#### `nosotros.astro` → `/nosotros`

- **Acerca de**: Información sobre la empresa
- **Funcionalidad**: Historia, misión, visión, equipo
- **Componentes**: Timeline, equipo, valores corporativos

#### `servicios.astro` → `/servicios`

- **Servicios**: Catálogo completo de servicios
- **Funcionalidad**: Descripción detallada de capacidades
- **Componentes**: Grid de servicios, casos de uso

#### `clientes.astro` → `/clientes`

- **Clientes**: Portafolio de clientes y casos de éxito
- **Funcionalidad**: Testimonios, proyectos realizados
- **Componentes**: Galería de clientes, casos de estudio

#### `proyectos.astro` → `/proyectos`

- **Proyectos**: Galería de trabajos realizados
- **Funcionalidad**: Showcase de proyectos completados
- **Componentes**: Galería filtrable, detalles de proyectos

#### `contacto.astro` → `/contacto`

- **Contacto**: Información de contacto y formulario
- **Funcionalidad**: Formulario de contacto, ubicación, datos
- **Componentes**: Formulario, mapa, información de contacto

## Convenciones de Astro

### Estructura de Página

```astro
---
// Frontmatter (JavaScript/TypeScript)
import Layout from '../layouts/Layout.astro';
import Component from '../components/Component.astro';

// Props y lógica del servidor
export interface Props {
  title?: string;
}

const { title = 'Página por defecto' } = Astro.props;
---

<!-- Template HTML -->
<Layout title={title}>
  <main>
    <Component />
  </main>
</Layout>

<style>
  /* Estilos scoped de la página */
</style>
```

### Manejo de Props

```astro
---
// Recibir datos desde otras páginas o APIs
export interface Props {
  data?: any;
  params?: Record<string, string>;
}

const { data, params } = Astro.props;
---
```

## Rutas Dinámicas

### Parámetros en URLs

```astro
// Archivo: [slug].astro
---
export async function getStaticPaths() {
  return [
    { params: { slug: 'proyecto-1' } },
    { params: { slug: 'proyecto-2' } },
  ];
}

const { slug } = Astro.params;
---
```

### Rutas Catch-all

```astro
// Archivo: [...path].astro
---
const { path } = Astro.params;
// Maneja rutas como /ruta/subruta/cualquier-cosa
---
```

## Pre-rendering y SSG

### Generación Estática

```astro
---
// Esta página se pre-renderiza en build time
export const prerender = true;

// Obtener datos en build time
const response = await fetch('https://api.ejemplo.com/data');
const data = await response.json();
---
```

### Datos de APIs Externas

```astro
---
import { wordpressService } from '../api/wordpress';

// Obtener posts de WordPress
const posts = await wordpressService.getPosts();
---

{posts.map(post => (
  <article>
    <h2>{post.title.rendered}</h2>
    <div set:html={post.content.rendered} />
  </article>
))}
```

## SEO y Meta Tags

### Configuración SEO

```astro
---
import Layout from '../layouts/Layout.astro';

const seoData = {
  title: 'Título de la página',
  description: 'Descripción para SEO',
  keywords: 'palabra1, palabra2, palabra3',
  ogImage: '/images/og-image.jpg'
};
---

<Layout {...seoData}>
  <!-- Contenido de la página -->
</Layout>
```

### Structured Data

```astro
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Selgesur",
  "url": "https://selgesur.com"
}
</script>
```

## Performance y Optimización

### Code Splitting

```astro
---
// Importación lazy de componentes pesados
const HeavyComponent = lazy(() => import('../components/HeavyComponent.astro'));
---

<HeavyComponent client:load />
```

### Client-side Hydration

```astro
<!-- Diferentes estrategias de hidratación -->
<Component client:load />        <!-- Inmediatamente -->
<Component client:idle />        <!-- Cuando el navegador esté idle -->
<Component client:visible />     <!-- Cuando sea visible -->
<Component client:media="(max-width: 768px)" /> <!-- Media query -->
```

## Mejores Prácticas

### Organización

1. **Una responsabilidad**: Cada página debe tener un propósito claro
2. **Reutilización**: Usar layouts para estructura común
3. **Componentes**: Extraer lógica repetitiva a componentes
4. **Datos**: Centralizar obtención de datos en el frontmatter

### Performance

1. **Lazy loading**: Cargar componentes pesados solo cuando sea necesario
2. **Optimización de imágenes**: Usar componentes optimizados de Astro
3. **Code splitting**: Dividir JavaScript por rutas
4. **Pre-rendering**: Generar páginas estáticas cuando sea posible

### SEO

1. **Meta tags**: Configurar title, description, keywords únicas
2. **URLs semánticas**: Usar nombres descriptivos de archivos
3. **Structured data**: Implementar JSON-LD para rich snippets
4. **Sitemap**: Generar sitemap automáticamente

## Debugging

### Modo Desarrollo

```bash
npm run dev
# Servidor de desarrollo con hot reload
```

### Build y Preview

```bash
npm run build
npm run preview
# Previsualizar versión de producción
```

### Logs y Debug

```astro
---
// Debug en el servidor
console.log('Data:', data);

// Información de la request
console.log('URL:', Astro.url);
console.log('Params:', Astro.params);
---
```
