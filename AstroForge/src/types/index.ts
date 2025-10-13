import {z} from 'zod'
/**
 * Schema Images used in WordPress REST API responses.
 * Traductor: Esquema de Imágenes usadas en las respuestas de la API REST de WordPress
 * @description Defines the structure of image objects including URL, width, and height.
 *
 */

const ImageSchema = z.object({
  url: z.string(),
  width: z.number(),
  height: z.number(),
  formats: z.array(z.enum(['webp', 'avif', 'jpeg', 'png'])).optional() // Optional array of formats
})

/**
 * Schema for optimized images compatible with Astro Picture component
 * Traductor: Esquema para imágenes optimizadas compatible con el componente Picture de Astro
 * @description Defines the structure for images that can be used with Astro's Picture component for optimization.
 * Supports both simple string URLs and complex image objects with multiple formats and sizes.
 */
export const OptimizedImageSchema = z.union([
  z.string().url(), // Simple URL string for backward compatibility
  z.object({
    src: z.string().url(),
    alt: z.string().optional(),
    width: z.number().optional(),
    height: z.number().optional(),
    formats: z.array(z.enum(['webp', 'avif', 'jpeg', 'png'])).optional(),
    sizes: z.string().optional(), // CSS sizes attribute for responsive images
    densities: z.array(z.number()).optional(), // For high-DPI displays
    quality: z.number().min(1).max(100).optional()
  })
])

export const featuredImagesSchema = z.object({
  thumbnail: ImageSchema,
  medium: ImageSchema,
  medium_large: ImageSchema,
  large: ImageSchema,
  full: ImageSchema
})

/**
 *  Schema for Gallery Images
 * Traductor: Esquema para las Imagenes de la Galeria
 * @description Defines the structure of gallery image objects including URL, caption, alt text, and sizes.
 * Can handle both string URLs and optimized image objects for better performance.
 */
export const gallerySchema = z.union([
  z.string().url(), // For simple string URLs (backward compatibility)
  OptimizedImageSchema, // For optimized images
  z.object({
    large: ImageSchema,
    full: ImageSchema
  })
])

/**
 * Blocks ACF Schema (Advanced Custom Fields)
 * Traductor: Esquema de bloques ACF (Advanced Custom Fields)
 * @description Define the structure of individual content blocks used in ACF.
 */
export const BlockSchema = z.object({
  title: z.string(),
  description: z.string(),
  image: z.string(),
  category: z.string().default('lightning'), // Valor por defecto para iconos
  background_card: z.array(gallerySchema).optional(),
  gallery_card: z.array(gallerySchema).optional() // Optional gallery field
})

/**
 * Base schema for a WordPress post or page.
 * Traductor: Esquema base para un post o pagina de WordPress
 * @description Base schema for WordPress posts/pages with common fields.
 */
export const BaseWPSchema = z.object({
  id: z.number(),
  title: z.object({rendered: z.string()}),
  acf: z.object({
    titleHeader: z.string(),
    subtitle: z.string()
  }),
  featured_images: featuredImagesSchema,
  content: z.object({rendered: z.string()})
})

/**
 * Schema for Proyectos Post Data
 */

export const ProjectsPageSchema = BaseWPSchema.extend({
  acf: z
    .object({
      section_title: z.string(),
      subtitle: z.string()
    })
    .catchall(BlockSchema)
})

/**
 * Schema for Market Data used in the application.
 * Traductor: Esquema para los datos de los mercados usados en la aplicacion.
 * @description Defines the structure of market objects including label, latitude, and longitude.
 */

const MarketSchema = z.object({
  label: z.string(),
  lat: z.number(),
  lng: z.number()
})

const LocationSchema = z.object({
  lat: z.number(),
  lng: z.number(),
  zoom: z.number(),
  markers: z.array(MarketSchema)
})

/**
 * Schema for Contact Page Data
 * Traductor: Esquema para la pagina de Contacto
 * @description Schema for Contact page including subtitle and location details.
 * This schema captures the necessary information for displaying contact details and a map location.
 */

export const ContactPageSchema = BaseWPSchema.extend({
  acf: z
    .object({
      subtitle: z.string()
    })
    .catchall(LocationSchema)
})

/**
 * Schema for Form Data Contact
 * Traductor: Esquema para los datos del formulario de contacto
 *@description Esquema para los datos del formulario de contacto
 */

export const ContactFormSchema = z.object({
  id: z.number(),
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().min(2).max(100),
  message: z.string().min(10).max(1000)
})

/**
 * Types inferred from the schemas above.
 * Traductor: Tipos inferidos de los esquemas anteriores.
 * @description These types are automatically generated from the Zod schemas to ensure type safety.
 */

export type ProjectsPageData = z.infer<typeof ProjectsPageSchema>
export type ContactPageData = z.infer<typeof ContactPageSchema>
export type Location = z.infer<typeof LocationSchema>
export type ContactFormData = z.infer<typeof ContactFormSchema>
export type Gallery = z.infer<typeof gallerySchema>
export type OptimizedImage = z.infer<typeof OptimizedImageSchema>
export type FeatureImages = z.infer<typeof featuredImagesSchema>
export type Image = z.infer<typeof ImageSchema>
