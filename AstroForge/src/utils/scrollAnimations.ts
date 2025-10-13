// Utilidad para animaciones de scroll usando @midudev/tailwind-animations
// Sistema mejorado y funcional

export class ScrollAnimations {
  private observer: IntersectionObserver | null = null
  private animatedElements = new Set<Element>()

  constructor() {
    if (typeof window !== 'undefined') {
      this.init()
    }
  }

  private init() {
    // Configuración del Intersection Observer
    const config = {
      threshold: 0.1, // 10% del elemento debe ser visible
      rootMargin: '0px 0px -100px 0px' // Se activa 100px antes
    }

    this.observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
          this.animateElement(entry.target)
          this.animatedElements.add(entry.target)
        }
      })
    }, config)

    // Inicializar después de un pequeño delay para asegurar que el DOM esté listo
    setTimeout(() => {
      this.observeElements()
    }, 100)
  }

  private animateElement(element: Element) {
    const animation = element.getAttribute('data-animation')
    const delay = element.getAttribute('data-delay') || '0ms'

    if (animation && element instanceof HTMLElement) {
      // Aplicar delay si existe
      const delayMs = parseInt(delay) || 0

      setTimeout(() => {
        // Remover estado inicial
        element.classList.remove('opacity-0', 'translate-y-8', 'scale-95')
        element.classList.add('opacity-100', 'translate-y-0', 'scale-100')

        // Agregar animación de @midudev/tailwind-animations
        element.classList.add(animation)
      }, delayMs)
    }
  }

  private observeElements() {
    if (!this.observer) return

    // Buscar elementos con la clase animate-on-scroll
    const elements = document.querySelectorAll('.animate-on-scroll')

    console.log(`🎬 Encontrados ${elements.length} elementos para animar`)

    elements.forEach(element => {
      // Aplicar estado inicial inmediatamente
      element.classList.add(
        'opacity-0',
        'translate-y-8',
        'scale-95',
        'transition-all',
        'duration-700',
        'ease-out'
      )

      // Observar el elemento
      this.observer!.observe(element)
    })
  }

  // Método público para re-escanear elementos (útil para contenido dinámico)
  public refresh() {
    this.observeElements()
  }

  // Método para observar elementos específicos
  public observe(selector: string) {
    if (!this.observer) return

    const elements = document.querySelectorAll(selector)
    elements.forEach(element => {
      if (!this.animatedElements.has(element)) {
        element.classList.add(
          'opacity-0',
          'translate-y-8',
          'scale-95',
          'transition-all',
          'duration-700',
          'ease-out'
        )
        this.observer!.observe(element)
      }
    })
  }

  public destroy() {
    if (this.observer) {
      this.observer.disconnect()
      this.observer = null
    }
    this.animatedElements.clear()
  }
}

// Instancia global
let scrollAnimationsInstance: ScrollAnimations | null = null

// Función para inicializar las animaciones
export function initScrollAnimations() {
  if (scrollAnimationsInstance) {
    scrollAnimationsInstance.destroy()
  }

  scrollAnimationsInstance = new ScrollAnimations()
  return scrollAnimationsInstance
}

// Función helper para crear elementos animados
export function createAnimatedElement(
  animation: string,
  delay: string = '0ms'
) {
  return {
    class: 'animate-on-scroll',
    'data-animation': animation,
    'data-delay': delay
  }
}
