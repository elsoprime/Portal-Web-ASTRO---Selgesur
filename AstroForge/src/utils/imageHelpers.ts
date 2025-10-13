/**
 * Image Optimization Helpers for Astro Picture Component
 * Traductor: Ayudantes de Optimización de Imágenes para el Componente Picture de Astro
 * @description Utility functions to work with optimized images and ensure compatibility with Astro's Picture component.
 * @author Esteban Soto Ojeda @elsoprimeDev
 * @version 1.0.0
 */

import type {OptimizedImage} from '@/types'

/**
 * Converts a simple URL string to an OptimizedImage object with default values
 * Traductor: Convierte una URL simple en un objeto OptimizedImage con valores por defecto
 */
export function createOptimizedImage(
  url: string,
  options?: {
    alt?: string
    width?: number
    height?: number
    formats?: ('webp' | 'avif' | 'jpeg' | 'png')[]
    sizes?: string
    quality?: number
  }
): OptimizedImage {
  return {
    src: url,
    alt: options?.alt || '',
    width: options?.width,
    height: options?.height,
    formats: options?.formats || ['webp', 'jpeg'],
    sizes: options?.sizes || '100vw',
    quality: options?.quality || 80
  }
}

/**
 * Checks if an OptimizedImage is a simple string URL
 * Traductor: Verifica si una OptimizedImage es una URL simple
 */
export function isStringUrl(image: OptimizedImage): image is string {
  return typeof image === 'string'
}

/**
 * Gets the source URL from an OptimizedImage regardless of its format
 * Traductor: Obtiene la URL de origen de una OptimizedImage independientemente de su formato
 */
export function getImageSrc(image: OptimizedImage): string {
  return isStringUrl(image) ? image : image.src
}

/**
 * Gets alt text from an OptimizedImage, with fallback
 * Traductor: Obtiene el texto alt de una OptimizedImage, con texto de reserva
 */
export function getImageAlt(
  image: OptimizedImage,
  fallback: string = ''
): string {
  return isStringUrl(image) ? fallback : image.alt || fallback
}

/**
 * Converts legacy client data to use optimized images
 * Traductor: Convierte datos de cliente legacy para usar imágenes optimizadas
 */
export function normalizeClientImages(clientData: any) {
  if (typeof clientData.logo === 'string') {
    clientData.logo = createOptimizedImage(clientData.logo, {
      alt: `Logo de ${clientData.name}`,
      formats: ['webp', 'png'],
      sizes: '(max-width: 768px) 150px, 200px'
    })
  }

  if (typeof clientData.background === 'string') {
    clientData.background = createOptimizedImage(clientData.background, {
      alt: `Fondo de ${clientData.name}`,
      formats: ['webp', 'jpeg'],
      sizes: '100vw',
      quality: 75
    })
  }

  // Normalize gallery images
  if (clientData.gallery && Array.isArray(clientData.gallery)) {
    clientData.gallery = clientData.gallery.map((img: any, index: number) => {
      if (typeof img === 'string') {
        return createOptimizedImage(img, {
          alt: `Galería ${clientData.name} - Imagen ${index + 1}`,
          formats: ['webp', 'jpeg'],
          sizes: '(max-width: 768px) 50vw, 33vw'
        })
      }
      return img
    })
  }

  return clientData
}
