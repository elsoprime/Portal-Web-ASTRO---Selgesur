/**
 * @module types/AbousSchema
 * @description This module contains Zod schemas and TypeScript types for the About page, Contact page, and Clients page.
 * It includes schemas for structured data such as titles, subtitles, images, and location details.
 * The types are inferred from the schemas to ensure type safety throughout the application.
 * Traductor: Este módulo contiene esquemas Zod y tipos TypeScript para la página Acerca de Nosotros.
 * Incluye esquemas para datos estructurados como títulos, subtítulos, imágenes y detalles de Misión, Visión y Valores.
 * Los tipos se infieren de los esquemas para garantizar la seguridad de tipos en toda la aplicación.
 * @requires zod
 *
 */
import {z} from 'zod'
import {BaseWPSchema} from '.'

const achievements = z.object({
  achievement: z.string()
})

/**
 * Blocks ACF Schema (Advanced Custom Fields)
 * Traductor: Esquema de bloques ACF (Advanced Custom Fields)
 * @description Define the structure of individual content blocks used in ACF.
 */
const BlockSchema = z.object({
  title: z.string(),
  description: z.string(),
  image: z.string()
})

/**
 * Schema for a single member in the Organization Chart
 * @description Schema for Organization Chart Members
 * Traductor: Esquema para Miembros del Organigrama de la seccion de Nosotros
 */
const OrganizationMemberSchema = z.object({
  full_name: z.string(),
  company_role: z.string(),
  description: z.string().optional(),
  email: z.string().optional(),
  work_experience: z.string().optional(),
  telephone_number: z.string().optional(),
  profile_picture: z.string().optional(),
  achievements: z.array(achievements).optional()
})

/**
 * Schema for About Us Page Data
 * Traductor: Esquema para la pagina de Nosotros
 * @description Schema for About Us page including section header, subtitle, and organization chart.
 */
export const AboutPageSchema = BaseWPSchema.extend({
  acf: z.object({
    title_header: z.string(),
    subtitle: z.string(),
    section_block: z.array(BlockSchema),
    organizational_structure: z.array(OrganizationMemberSchema).optional()
  })
})

/**
 * @description TypeScript type for About Us page data inferred from the Zod schema.
 * Traductor: Tipo TypeScript para los datos de la página Acerca de Nosotros inferido del esquema Zod.
 */
export type AboutPageData = z.infer<typeof AboutPageSchema>
export type OrganizationMember = z.infer<typeof OrganizationMemberSchema>
export type Archievement = z.infer<typeof achievements>
