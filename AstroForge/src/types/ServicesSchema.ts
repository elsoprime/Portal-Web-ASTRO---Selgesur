/**
 * @module types/Services
 * @description This module contains Zod schemas and TypeScript types for the Services page
 * It includes schemas for structured data such as titles, subtitles, images, and location details.
 * The types are inferred from the schemas to ensure type safety throughout the application.
 * Traductor: Este módulo contiene esquemas Zod y tipos TypeScript para la página de Servicios.
 * Incluye esquemas para datos estructurados como títulos, subtítulos, imágenes y detalles de los servicios.
 * Los tipos se infieren de los esquemas para garantizar la seguridad de tipos en toda la aplicación.
 * @requires zod
 *
 */

import {z} from 'zod'
import {BaseWPSchema, BlockSchema} from '.'

/**
 * @description Blocks Schema for Services Page Activities
 * Traductor: Esquema de bloques para las actividades de la pagina de Servicios
 * Cada bloque representa una actividad con su título, descripción e imagen asociada.
 * Estos bloques permiten estructurar y presentar las actividades de manera clara y atractiva.
 */
export const ActivitiesBlockSchema = z.object({
  title: z.string(),
  description: z.string()
})

/**
 * Schema for Services Page Data
 * Traductor: Esquema para la pagina de Servicios
 * @description Schema for Services page including section title, subtitle, and activities.
 */
export const ServicesPageSchema = BaseWPSchema.extend({
  acf: z.object({
    title_header: z.string(),
    subtitle: z.string(),
    section_block: z.array(BlockSchema),
    activities_section: z.array(ActivitiesBlockSchema).optional()
  })
})

/**
 * @description TypeScript type for Services page data inferred from the Zod schema.
 * Traductor: Tipo TypeScript para los datos de la página de Servicios inferido del esquema Zod.
 */

export type ServicesPageData = z.infer<typeof ServicesPageSchema>
