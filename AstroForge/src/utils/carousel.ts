/**
 * Carousel Utility Functions
 * @description Funciones reutilizables para crear carruseles interactivos
 * @author Esteban Soto Ojeda @elsoprimeDev
 */

export interface CarouselOptions {
  autoplay?: boolean
  autoplaySpeed?: number
  pauseOnHover?: boolean
  enableKeyboard?: boolean
  enableTouch?: boolean
}

export interface CarouselInstance {
  currentSlide: number
  totalSlides: number
  nextSlide: () => void
  prevSlide: () => void
  goToSlide: (index: number) => void
  destroy: () => void
}

/**
 * Inicializa un carrusel en el elemento especificado
 * @param container - El contenedor del carrusel
 * @param options - Opciones de configuración
 * @returns Instancia del carrusel
 */
export function initializeCarousel(
  container: Element,
  options: CarouselOptions = {}
): CarouselInstance {
  // Prevenir múltiples inicializaciones
  if ((container as any).__carouselInitialized) {
    return (container as any).__carouselInstance
  }

  const {
    autoplay = false,
    autoplaySpeed = 5000,
    pauseOnHover = true,
    enableKeyboard = true,
    enableTouch = false
  } = options

  let currentSlide = 0
  let autoplayInterval: NodeJS.Timeout | null = null

  const slides = container.querySelectorAll('.carousel-slide')
  const indicators = container.querySelectorAll('.carousel-indicator')
  const prevBtn = container.querySelector('.carousel-prev') as HTMLElement
  const nextBtn = container.querySelector('.carousel-next') as HTMLElement

  const totalSlides = slides.length

  // Si no hay slides o solo hay uno, no inicializar
  if (totalSlides <= 1) {
    const emptyInstance = {
      currentSlide: 0,
      totalSlides,
      nextSlide: () => {},
      prevSlide: () => {},
      goToSlide: () => {},
      destroy: () => {}
    }
    ;(container as any).__carouselInitialized = true
    ;(container as any).__carouselInstance = emptyInstance
    return emptyInstance
  }

  /**
   * Muestra un slide específico
   */
  function showSlide(index: number) {
    // Validar índice
    if (index < 0 || index >= totalSlides) return

    // Ocultar todos los slides
    slides.forEach((slide, i) => {
      const slideElement = slide as HTMLElement
      if (i === index) {
        slideElement.classList.remove('opacity-0', 'z-0')
        slideElement.classList.add('opacity-40', 'z-10')
      } else {
        slideElement.classList.remove('opacity-40', 'z-10')
        slideElement.classList.add('opacity-0', 'z-0')
      }
    })

    // Actualizar indicadores
    indicators.forEach((indicator, i) => {
      const indicatorElement = indicator as HTMLElement
      if (i === index) {
        indicatorElement.classList.remove('bg-white/40')
        indicatorElement.classList.add('bg-white')
      } else {
        indicatorElement.classList.remove('bg-white')
        indicatorElement.classList.add('bg-white/40')
      }
    })

    currentSlide = index
  }

  /**
   * Va al siguiente slide
   */
  function nextSlide() {
    const next = (currentSlide + 1) % totalSlides
    showSlide(next)
  }

  /**
   * Va al slide anterior
   */
  function prevSlide() {
    const prev = (currentSlide - 1 + totalSlides) % totalSlides
    showSlide(prev)
  }

  /**
   * Va a un slide específico
   */
  function goToSlide(index: number) {
    showSlide(index)
  }

  /**
   * Inicia el autoplay
   */
  function startAutoplay() {
    if (autoplay && !autoplayInterval) {
      autoplayInterval = setInterval(nextSlide, autoplaySpeed)
    }
  }

  /**
   * Pausa el autoplay
   */
  function stopAutoplay() {
    if (autoplayInterval) {
      clearInterval(autoplayInterval)
      autoplayInterval = null
    }
  }

  // Event listeners para botones de navegación
  if (nextBtn) {
    // Remover listener existente si existe
    const existingNextHandler = (nextBtn as any).__carouselNextHandler
    if (existingNextHandler) {
      nextBtn.removeEventListener('click', existingNextHandler)
    }

    const nextHandler = (e: Event) => {
      e.preventDefault()
      e.stopPropagation()
      nextSlide()
    }

    nextBtn.addEventListener('click', nextHandler)
    ;(nextBtn as any).__carouselNextHandler = nextHandler
  }

  if (prevBtn) {
    // Remover listener existente si existe
    const existingPrevHandler = (prevBtn as any).__carouselPrevHandler
    if (existingPrevHandler) {
      prevBtn.removeEventListener('click', existingPrevHandler)
    }

    const prevHandler = (e: Event) => {
      e.preventDefault()
      e.stopPropagation()
      prevSlide()
    }

    prevBtn.addEventListener('click', prevHandler)
    ;(prevBtn as any).__carouselPrevHandler = prevHandler
  }

  // Event listeners para indicadores
  indicators.forEach((indicator, index) => {
    const indicatorElement = indicator as HTMLElement

    // Remover listeners existentes
    const existingClickHandler = (indicatorElement as any)
      .__carouselClickHandler
    if (existingClickHandler) {
      indicatorElement.removeEventListener('click', existingClickHandler)
    }

    const clickHandler = (e: Event) => {
      e.preventDefault()
      e.stopPropagation()
      goToSlide(index)
    }

    indicatorElement.addEventListener('click', clickHandler)
    ;(indicatorElement as any).__carouselClickHandler = clickHandler

    // Soporte para teclado en indicadores
    if (enableKeyboard) {
      const existingKeyHandler = (indicatorElement as any).__carouselKeyHandler
      if (existingKeyHandler) {
        indicatorElement.removeEventListener('keydown', existingKeyHandler)
      }

      const keyHandler = (e: Event) => {
        const keyEvent = e as KeyboardEvent
        if (keyEvent.key === 'Enter' || keyEvent.key === ' ') {
          e.preventDefault()
          goToSlide(index)
        }
      }

      indicatorElement.addEventListener('keydown', keyHandler)
      ;(indicatorElement as any).__carouselKeyHandler = keyHandler
    }
  })

  // Soporte para navegación con teclado en todo el carrusel
  if (enableKeyboard) {
    container.addEventListener('keydown', (e: Event) => {
      const keyEvent = e as KeyboardEvent
      if (keyEvent.key === 'ArrowLeft') {
        e.preventDefault()
        prevSlide()
      } else if (keyEvent.key === 'ArrowRight') {
        e.preventDefault()
        nextSlide()
      }
    })

    // Hacer el carrusel focusable
    container.setAttribute('tabindex', '0')
  }

  // Manejo de autoplay y hover
  if (autoplay) {
    startAutoplay()

    if (pauseOnHover) {
      container.addEventListener('mouseenter', stopAutoplay)
      container.addEventListener('mouseleave', startAutoplay)
    }
  }

  // Soporte para touch/swipe (básico)
  if (enableTouch) {
    let startX = 0
    let startY = 0

    container.addEventListener('touchstart', (e: Event) => {
      const touchEvent = e as TouchEvent
      startX = touchEvent.touches[0].clientX
      startY = touchEvent.touches[0].clientY
    })

    container.addEventListener('touchend', (e: Event) => {
      if (!startX || !startY) return

      const touchEvent = e as TouchEvent
      const endX = touchEvent.changedTouches[0].clientX
      const endY = touchEvent.changedTouches[0].clientY

      const diffX = startX - endX
      const diffY = startY - endY

      // Verificar que sea un swipe horizontal
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        if (diffX > 0) {
          nextSlide() // Swipe izquierda -> siguiente
        } else {
          prevSlide() // Swipe derecha -> anterior
        }
      }

      startX = 0
      startY = 0
    })
  }

  /**
   * Destruye el carrusel y limpia los event listeners
   */
  function destroy() {
    stopAutoplay()

    // Limpiar event listeners de botones
    if (nextBtn) {
      const nextHandler = (nextBtn as any).__carouselNextHandler
      if (nextHandler) {
        nextBtn.removeEventListener('click', nextHandler)
        delete (nextBtn as any).__carouselNextHandler
      }
    }

    if (prevBtn) {
      const prevHandler = (prevBtn as any).__carouselPrevHandler
      if (prevHandler) {
        prevBtn.removeEventListener('click', prevHandler)
        delete (prevBtn as any).__carouselPrevHandler
      }
    }

    // Limpiar event listeners de indicadores
    indicators.forEach(indicator => {
      const indicatorElement = indicator as HTMLElement

      const clickHandler = (indicatorElement as any).__carouselClickHandler
      if (clickHandler) {
        indicatorElement.removeEventListener('click', clickHandler)
        delete (indicatorElement as any).__carouselClickHandler
      }

      const keyHandler = (indicatorElement as any).__carouselKeyHandler
      if (keyHandler) {
        indicatorElement.removeEventListener('keydown', keyHandler)
        delete (indicatorElement as any).__carouselKeyHandler
      }
    })

    // Marcar como no inicializado
    delete (container as any).__carouselInitialized
    delete (container as any).__carouselInstance
  }

  const instance = {
    currentSlide,
    totalSlides,
    nextSlide,
    prevSlide,
    goToSlide,
    destroy
  }

  // Marcar como inicializado y guardar instancia
  ;(container as any).__carouselInitialized = true
  ;(container as any).__carouselInstance = instance

  return instance
}

/**
 * Inicializa todos los carruseles en la página
 * @param selector - Selector CSS para los contenedores de carrusel
 * @param options - Opciones de configuración
 * @returns Array de instancias de carrusel
 */
export function initializeAllCarousels(
  selector: string = '.carousel-container',
  options: CarouselOptions = {}
): CarouselInstance[] {
  const carousels = document.querySelectorAll(selector)
  const instances: CarouselInstance[] = []

  carousels.forEach(carousel => {
    const instance = initializeCarousel(carousel, options)
    instances.push(instance)
  })

  return instances
}

/**
 * Función de conveniencia para inicializar carruseles cuando el DOM esté listo
 * @param selector - Selector CSS para los contenedores de carrusel
 * @param options - Opciones de configuración
 */
export function autoInitCarousels(
  selector: string = '.carousel-container',
  options: CarouselOptions = {}
) {
  const initializeCarouselsNow = () => {
    // Pequeño delay para asegurar que Astro haya terminado de renderizar
    setTimeout(() => {
      initializeAllCarousels(selector, options)
    }, 100)
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeCarouselsNow)
  } else {
    // Si el DOM ya está listo, usar requestAnimationFrame para el siguiente frame
    requestAnimationFrame(initializeCarouselsNow)
  }
}

/**
 * Reinicializa todos los carruseles (útil después de cambios dinámicos en el DOM)
 * @param selector - Selector CSS para los contenedores de carrusel
 * @param options - Opciones de configuración
 */
export function reinitializeCarousels(
  selector: string = '.carousel-container',
  options: CarouselOptions = {}
) {
  // Destruir carruseles existentes
  const existingCarousels = document.querySelectorAll(selector)
  existingCarousels.forEach(carousel => {
    const instance = (carousel as any).__carouselInstance
    if (instance && typeof instance.destroy === 'function') {
      instance.destroy()
    }
  })

  // Reinicializar
  return initializeAllCarousels(selector, options)
}
