# Componentes - Directorio Components

Este directorio contiene todos los componentes reutilizables de la aplicación, organizados por funcionalidad y propósito.

## Estructura de Directorios

### 📁 Secciones Principales

- **`about/`** - Componentes para la sección "Nosotros/Quiénes Somos"
- **`clients/`** - Componentes para mostrar clientes y casos de éxito
- **`contact/`** - Componentes del formulario de contacto y información
- **`gallery/`** - Componentes para galerías de imágenes y proyectos
- **`home/`** - Componentes específicos de la página principal
- **`services/`** - Componentes para mostrar servicios y capacidades

### 🧩 Componentes Compartidos

- **`Shared/`** - Componentes reutilizables en múltiples secciones
- **`UI/`** - Componentes base de interfaz de usuario (botones, cards, etc.)

## Convenciones

### Nomenclatura

- Usar PascalCase para nombres de componentes
- Nombres descriptivos que indiquen su función
- Extensión `.astro` para componentes de Astro

### Estructura de Archivos

```
ComponentName.astro
├── Props interfaces (TypeScript)
├── Script logic
├── Template (HTML)
└── Styles (CSS/SCSS)
```

## Uso

### Importación

```astro
---
import ComponentName from '../components/folder/ComponentName.astro';
---

<ComponentName prop1="value" prop2={variable} />
```

### Props

- Utilizar TypeScript para definir interfaces de props
- Documentar props complejas en comentarios
- Proporcionar valores por defecto cuando sea apropiado

## Responsabilidades

- **Presentación**: Manejar la presentación visual de datos
- **Interactividad**: Gestionar eventos de usuario básicos
- **Reutilización**: Ser suficientemente genéricos para reutilización
- **Accesibilidad**: Cumplir estándares de accesibilidad web

## Mejores Prácticas

1. **Componentes pequeños y enfocados**: Cada componente debe tener una responsabilidad clara
2. **Props tipadas**: Usar TypeScript para todas las props
3. **Estilos scoped**: Mantener estilos específicos del componente
4. **Documentación**: Comentar componentes complejos
5. **Testing**: Considerar casos de uso y edge cases

## Dependencias Comunes

- Astro framework
- TypeScript para tipado
- CSS Modules o styled-components
- Librerías de iconos (si aplica)
