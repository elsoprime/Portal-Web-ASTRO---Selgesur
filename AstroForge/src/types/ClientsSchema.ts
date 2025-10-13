/**
 * Schema for Clients Page Data
 * Traductor: Esquema para la página de Clientes
 * @description Schema for Clients page including client information and section details.
 * This schema captures the necessary information for displaying client details and logos.
 */

import {z} from 'astro:content'
import {BaseWPSchema} from './'

/**
 * Schemas for Testimonials Section
 * Traductor: Esquemas para la sección de testimonios
 * @description Defines the structure of testimonial objects including name, position, company, photo, and testimonial text.
 */

export const TestimonialSchema = z.object({
  name: z.string(),
  position: z.string(),
  company: z.string(),
  photo: z.string().url(),
  testimonial: z.string()
})

/**
 * Schema for Client Data
 * Traductor: Esquema para los datos de clientes
 * @description Defines the structure of client objects including title, description, images, and logo.
 */
export const ClientSchema = z.object({
  title: z.string(),
  description: z.string(),
  background_card: z.array(z.string().url()),
  logo: z.string().url(),
  status: z.enum(['active', 'completed']).optional().default('completed')
})

/**
 * Schema for Clients Section
 * Traductor: Esquema para la sección de clientes
 * @description Schema for the clients section including header information and client blocks.
 */
export const ClientsSectionSchema = z.object({
  title_header: z.string(),
  subtitle: z.string(),
  section_block: z.array(ClientSchema),
  testimonials_block: z.array(TestimonialSchema).optional().default([])
})

/**
 * Schema for Clients Page Data
 * Traductor: Esquema para la página de clientes
 * @description Schema for Clients page including client information and section details.
 */
export const ClientsPageSchema = BaseWPSchema.extend({
  acf: ClientsSectionSchema
})

/**
 * Types inferred from the schemas above.
 * Traductor: Tipos inferidos de los esquemas anteriores.
 * @description These types are automatically generated from the Zod schemas to ensure type safety.
 */
export type Client = z.infer<typeof ClientSchema>
export type Testimonial = z.infer<typeof TestimonialSchema>
export type ClientsSection = z.infer<typeof ClientsSectionSchema>
export type ClientsPageData = z.infer<typeof ClientsPageSchema>
