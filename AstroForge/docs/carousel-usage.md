# Carousel Utility Documentation

Utilidad reutilizable para crear carruseles interactivos en proyectos Astro.

## 📁 Archivos

- `src/utils/carousel.ts` - Lógica JavaScript del carrusel
- `src/styles/carousel.css` - Estilos CSS reutilizables

## 🚀 Uso Básico

### 1. Importar y usar en un componente Astro

```astro
---
import '@/styles/carousel.css'
---

<!-- Tu HTML del carrusel aquí -->

<script>
import { autoInitCarousels } from '@/utils/carousel';

// Inicializar carruseles automáticamente
autoInitCarousels('.carousel-container', {
  autoplay: false,
  autoplaySpeed: 5000,
  pauseOnHover: true,
  enableKeyboard: true,
  enableTouch: true
});
</script>
```

### 2. Estructura HTML requerida

```html
<div class="carousel-container" data-client-id="unique-id">
  <!-- Slides -->
  <div class="carousel-slide opacity-40 z-10">
    <img src="imagen1.jpg" alt="Slide 1" />
  </div>
  <div class="carousel-slide opacity-0 z-0">
    <img src="imagen2.jpg" alt="Slide 2" />
  </div>

  <!-- Botones de navegación (opcionales) -->
  <button class="carousel-prev">❮</button>
  <button class="carousel-next">❯</button>

  <!-- Indicadores (opcionales) -->
  <div class="carousel-indicators">
    <button class="carousel-indicator bg-white"></button>
    <button class="carousel-indicator bg-white/40"></button>
  </div>

  <!-- Badges (opcionales) -->
  <div class="carousel-badges">
    <span class="carousel-badge carousel-badge-gallery">Galería</span>
  </div>
</div>
```

## ⚙️ Opciones de Configuración

```typescript
interface CarouselOptions {
  autoplay?: boolean // Reproducción automática (default: false)
  autoplaySpeed?: number // Velocidad en ms (default: 5000)
  pauseOnHover?: boolean // Pausar al hacer hover (default: true)
  enableKeyboard?: boolean // Navegación con teclado (default: true)
  enableTouch?: boolean // Soporte para gestos táctiles (default: false)
}
```

## 🎮 Controles y Navegación

### Teclado

- `Arrow Left` / `Arrow Right` - Navegar slides
- `Enter` / `Space` - Activar indicadores

### Touch/Swipe

- Deslizar horizontal - Cambiar slides

### Mouse

- Click en botones de navegación
- Click en indicadores
- Hover para mostrar controles

## 🎨 Clases CSS Disponibles

### Contenedor

- `.carousel-container` - Contenedor principal
- `.carousel-loading` - Estado de carga
- `.carousel-disabled` - Estado deshabilitado

### Slides

- `.carousel-slide` - Slide individual
- `.carousel-fade-in` - Slide visible
- `.carousel-fade-out` - Slide oculto

### Controles

- `.carousel-prev` - Botón anterior
- `.carousel-next` - Botón siguiente
- `.carousel-indicator` - Indicador individual

### Badges

- `.carousel-badges` - Contenedor de badges
- `.carousel-badge` - Badge individual
- `.carousel-badge-gallery` - Badge de galería
- `.carousel-badge-status` - Badge de estado
- `.carousel-badge-indicator` - Indicador de pulso

### Utilidades

- `.carousel-pulse` - Animación de pulso
- `.carousel-touch` - Soporte táctil
- `.carousel-swiping` - Estado de deslizamiento

## 📖 API de la Instancia

```typescript
interface CarouselInstance {
  currentSlide: number // Slide actual
  totalSlides: number // Total de slides
  nextSlide: () => void // Ir al siguiente
  prevSlide: () => void // Ir al anterior
  goToSlide: (index: number) => void // Ir a slide específico
  destroy: () => void // Limpiar instancia
}
```

### Uso manual

```javascript
import {initializeCarousel} from '@/utils/carousel'

const container = document.querySelector('.my-carousel')
const carousel = initializeCarousel(container, {
  autoplay: true,
  autoplaySpeed: 3000
})

// Controlar manualmente
carousel.nextSlide()
carousel.goToSlide(2)
carousel.destroy()
```

## 🔧 Personalización

### Estilos personalizados

```css
/* Sobrescribir estilos del carrusel */
.my-custom-carousel .carousel-prev {
  background-color: red;
}

.my-custom-carousel .carousel-indicator {
  border-radius: 0;
}
```

### Configuración avanzada

```javascript
// Inicializar múltiples carruseles con diferentes configuraciones
const heroCarousels = initializeAllCarousels('.hero-carousel', {
  autoplay: true,
  autoplaySpeed: 4000
})

const galleryCarousels = initializeAllCarousels('.gallery-carousel', {
  enableTouch: true,
  enableKeyboard: false
})
```

## 🎯 Casos de Uso

1. **Galería de imágenes** - Mostrar múltiples imágenes de un proyecto
2. **Hero slider** - Carrusel principal de la página
3. **Testimonios** - Rotar testimonios de clientes
4. **Productos** - Mostrar diferentes productos
5. **Portfolio** - Galería de trabajos realizados

## 🔍 Troubleshooting

### El carrusel no funciona

- Verificar que el HTML tenga la estructura correcta
- Asegurar que las clases CSS estén aplicadas
- Comprobar que el JavaScript se ejecute después del DOM loaded

### Los estilos no se aplican

- Importar el archivo CSS: `import '@/styles/carousel.css'`
- Verificar que no haya conflictos con otros estilos
- Comprobar la especificidad CSS

### Touch no funciona en móvil

- Habilitar `enableTouch: true` en las opciones
- Verificar que no haya conflictos con otros event listeners
- Probar en dispositivo real (no solo DevTools)

## 🎨 Ejemplo Completo

```astro
---
import '@/styles/carousel.css'
---

<div class="carousel-container">
  {images.map((image, index) => (
    <div class={`carousel-slide ${index === 0 ? 'opacity-40 z-10' : 'opacity-0 z-0'}`}>
      <img src={image.src} alt={image.alt} />
    </div>
  ))}

  <button class="carousel-prev">‹</button>
  <button class="carousel-next">›</button>

  <div class="carousel-indicators">
    {images.map((_, index) => (
      <button class={`carousel-indicator ${index === 0 ? 'bg-white' : 'bg-white/40'}`}></button>
    ))}
  </div>

  <div class="carousel-badges">
    <span class="carousel-badge carousel-badge-gallery">Galería</span>
  </div>
</div>

<script>
import { autoInitCarousels } from '@/utils/carousel';

autoInitCarousels('.carousel-container', {
  autoplay: true,
  autoplaySpeed: 4000,
  enableTouch: true
});
</script>
```
