# AstroForge - Configuración del Proyecto

## 🚀 Configuración de Variables de Entorno

Para que el proyecto funcione correctamente, necesitas configurar las siguientes variables de entorno:

### 1. Crear archivo de configuración local

```bash
# Copia el archivo de ejemplo
cp .env.example .env
```

### 2. Configurar variables en `.env`

```bash
# URL base de tu API de WordPress (opcional)
PUBLIC_API_BASE_URL=https://tu-dominio.com/wp-json/wp/v2

# Dominios permitidos para imágenes
PUBLIC_WORDPRESS_DOMAIN=tu-dominio.com
PUBLIC_WORDPRESS_DOMAIN_DEV=localhost:3000

# Configuración de API
PUBLIC_API_TIMEOUT=10000
PUBLIC_API_RETRY_ATTEMPTS=3
```

### 3. Configuración para producción (Netlify)

En tu panel de Netlify, configura estas variables de entorno:

- `PUBLIC_API_BASE_URL`: URL de tu API de WordPress
- `PUBLIC_WORDPRESS_DOMAIN`: Dominio de producción
- `PUBLIC_WORDPRESS_DOMAIN_DEV`: Dominio de desarrollo

## ⚠️ Importante

- **NUNCA** commits el archivo `.env` al repositorio
- Usa valores genéricos en `.env.example`
- Configura las variables reales en tu entorno local y en Netlify

## 🛠️ Instalación

```bash
npm install
npm run dev
```

## 🎨 Personalización

### Colores y Diseño

El tema usa Tailwind CSS con configuración personalizada. Puedes modificar:

- `tailwind.config.ts` - Configuración de colores y estilos
- `src/styles/global.css` - Estilos globales y utilidades

### Contenido

- Modifica `src/data/index.ts` para cambiar el contenido principal
- Actualiza los componentes en `src/components/` según tus necesidades
- Personaliza las páginas en `src/pages/`

### Imágenes

- Coloca tus imágenes en `src/assets/images/`
- Usa el componente `Picture` de Astro para optimización automática

## 🚀 Despliegue

### Netlify (Recomendado)

1. Conecta tu repositorio a Netlify
2. Configura las variables de entorno
3. El build se ejecutará automáticamente

### Otros proveedores

El proyecto es compatible con:

- Vercel
- GitHub Pages
- Railway
- Cualquier proveedor que soporte sitios estáticos

## 📝 Notas de Desarrollo

- El proyecto usa TypeScript para mejor desarrollo
- Todos los componentes están tipados
- Se incluyen animaciones con AOS
- Optimizado para SEO y rendimiento

# Autor: @elsoprimeDev
