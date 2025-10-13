# Assets - Recursos Estáticos

Este directorio contiene todos los recursos estáticos utilizados en la aplicación: imágenes, iconos, videos, y otros archivos multimedia.

## Estructura de Directorios

### 🖼️ `images/`

Contiene todas las imágenes utilizadas en el sitio

- **Fotografías de proyectos**: Imágenes de trabajos realizados
- **Fotografías corporativas**: Equipo, instalaciones, eventos
- **Banners y headers**: Imágenes principales de secciones
- **Backgrounds**: Fondos para secciones específicas

### 🎯 `icons/`

Iconos y elementos gráficos pequeños

- **Iconos de servicios**: Representaciones visuales de servicios
- **Iconos de navegación**: Elementos de UI
- **Iconos sociales**: Enlaces a redes sociales
- **Iconos técnicos**: Equipos, herramientas, tecnologías

### 🎬 Videos

Archivos de video para el sitio

- **`background-video.mp4`**: Video de fondo principal
- **Videos corporativos**: Presentaciones de la empresa
- **Videos de proyectos**: Documentación audiovisual de trabajos

### 🎨 Recursos Gráficos Principales

#### Branding

- **`astro.svg`**: Logo de Astro framework
- **`background.svg`**: Elementos gráficos de fondo
- **Elementos SVG**: Gráficos vectoriales escalables

#### Backgrounds

- **`bgHeader.png`**: Fondo del header principal
- **`bgNosotros.jpg`**: Fondo de la sección "Nosotros"

## Convenciones de Nomenclatura

### Archivos de Imagen

```
categoria-descripcion-tamaño.extensión
bg-header-1920x1080.jpg
icon-servicio-energia-64x64.svg
photo-proyecto-saesa-800x600.jpg
```

### Organización por Tipo

- **JPG/JPEG**: Fotografías con muchos colores
- **PNG**: Imágenes con transparencia
- **SVG**: Iconos y gráficos vectoriales
- **WebP**: Formato moderno para web (cuando sea compatible)

## Optimización de Imágenes

### Tamaños Recomendados

```javascript
// Responsive breakpoints
const imageSizes = {
  mobile: '320px',
  tablet: '768px',
  desktop: '1200px',
  xl: '1920px'
}
```

### Formatos por Uso

- **Hero images**: 1920x1080 (JPG/WebP)
- **Thumbnails**: 300x200 (JPG/WebP)
- **Iconos**: 64x64, 128x128 (SVG preferido)
- **Logos**: Vectorial (SVG)

## Uso en Componentes

### Importación Estática

```astro
---
import heroImage from '../assets/images/hero-bg.jpg';
import companyLogo from '../assets/icons/logo.svg';
---

<img src={heroImage} alt="Imagen principal" />
<img src={companyLogo} alt="Logo empresa" />
```

### Importación Dinámica

```astro
---
const imagePath = `/src/assets/images/${imageName}.jpg`;
---

<img src={imagePath} alt="Imagen dinámica" />
```

### Optimización con Astro

```astro
---
import { Picture } from '@astrojs/image/components';
import heroImage from '../assets/images/hero.jpg';
---

<Picture
  src={heroImage}
  widths={[320, 768, 1200]}
  formats={['webp', 'jpg']}
  alt="Imagen optimizada"
/>
```

## Mejores Prácticas

### Performance

1. **Compresión**: Usar herramientas como TinyPNG, ImageOptim
2. **Formatos modernos**: WebP para navegadores compatibles
3. **Lazy loading**: Cargar imágenes cuando sean necesarias
4. **Responsive**: Servir tamaños apropiados según dispositivo

### Organización

1. **Estructura clara**: Directorios por tipo/categoría
2. **Nomenclatura consistente**: Seguir convenciones de nombres
3. **Documentación**: Mantener inventario de assets importantes
4. **Versionado**: Considerar versionado para assets críticos

### Accesibilidad

1. **Alt text**: Descripciones significativas para todas las imágenes
2. **Contraste**: Verificar contraste en imágenes con texto
3. **Tamaño**: Considerar visibilidad en diferentes tamaños

## Herramientas Recomendadas

### Optimización

- **ImageOptim**: Compresión sin pérdida
- **TinyPNG**: Compresión de PNG/JPG
- **SVGO**: Optimización de SVG

### Edición

- **Adobe Photoshop**: Edición avanzada
- **GIMP**: Alternativa gratuita
- **Sketch/Figma**: Diseño de UI/UX

## Consideraciones de Copyright

- ✅ **Usar solo**: Imágenes con licencia apropiada
- ✅ **Documentar**: Fuente y licencia de imágenes de terceros
- ✅ **Verificar**: Derechos de uso comercial
- ❌ **Evitar**: Imágenes sin licencia clara
