/**
 * Utilidades para el componente ScrollTop
 * Maneja la lógica de mostrar/ocultar el botón y las animaciones
 */

interface ScrollTopConfig {
  threshold?: number
  buttonId?: string
}

export class ScrollTopManager {
  private button: HTMLElement | null = null
  private threshold: number
  private buttonId: string
  private isVisible: boolean = false
  private isScrollingUp: boolean = false
  private lastScrollY: number = 0
  private scrollHandler: (event: Event) => void
  private clickHandler: (event: Event) => void

  constructor(config: ScrollTopConfig = {}) {
    this.threshold = config.threshold || 300
    this.buttonId = config.buttonId || 'scrollToTopBtn'

    // Bind handlers para poder removerlos correctamente
    this.scrollHandler = this.handleScroll.bind(this)
    this.clickHandler = this.handleButtonClick.bind(this)
  }

  /**
   * Inicializa el ScrollTop manager
   */
  init(): void {
    this.button = document.getElementById(this.buttonId)
    if (!this.button) {
      console.warn(`ScrollTop button with id "${this.buttonId}" not found`)
      return
    }

    this.setupEventListeners()
    this.updateButtonVisibility()
  }

  /**
   * Configura los event listeners
   */
  private setupEventListeners(): void {
    // Listener para el scroll
    window.addEventListener('scroll', this.scrollHandler, {
      passive: true
    })

    // Listener para el click del botón
    if (this.button) {
      this.button.addEventListener('click', this.clickHandler)
    }
  }

  /**
   * Maneja el evento de scroll
   */
  private handleScroll(): void {
    const currentScrollY = window.scrollY

    // Determina la dirección del scroll
    this.isScrollingUp = currentScrollY < this.lastScrollY
    this.lastScrollY = currentScrollY

    this.updateButtonVisibility()
    this.updateAnimation()
  }

  /**
   * Actualiza la visibilidad del botón
   */
  private updateButtonVisibility(): void {
    if (!this.button) return

    const shouldShow = window.scrollY > this.threshold

    if (shouldShow && !this.isVisible) {
      this.showButton()
    } else if (!shouldShow && this.isVisible) {
      this.hideButton()
    }
  }

  /**
   * Muestra el botón
   */
  private showButton(): void {
    if (!this.button) return

    this.isVisible = true
    this.button.classList.remove('opacity-0', 'pointer-events-none')
    this.button.classList.add('opacity-100', 'pointer-events-auto')
  }

  /**
   * Oculta el botón
   */
  private hideButton(): void {
    if (!this.button) return

    this.isVisible = false
    this.button.classList.remove('opacity-100', 'pointer-events-auto')
    this.button.classList.add('opacity-0', 'pointer-events-none')
  }

  /**
   * Actualiza la animación del engranaje según la dirección del scroll
   */
  private updateAnimation(): void {
    if (!this.button) return

    const icon = this.button.querySelector('.scroll-icon')
    if (!icon) return

    // Remover clases de animación previas
    icon.classList.remove('animate-spin-right', 'animate-spin-left')

    // Agregar animación según la dirección
    if (this.isScrollingUp) {
      icon.classList.add('animate-spin-left')
    } else {
      icon.classList.add('animate-spin-right')
    }
  }

  /**
   * Maneja el click del botón
   */
  private handleButtonClick(): void {
    if (!this.button) return

    const icon = this.button.querySelector('.scroll-icon')
    if (icon) {
      // Cambiar dirección al hacer click y agregar animación temporal
      icon.classList.remove('animate-spin-right', 'animate-spin-left')
      icon.classList.add('animate-spin-left')

      // Ocultar temporalmente el botón durante el scroll
      setTimeout(() => {
        this.hideButton()
      }, 200)
    }

    // Scroll suave al inicio
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  /**
   * Destruye el manager y limpia los event listeners
   */
  destroy(): void {
    window.removeEventListener('scroll', this.scrollHandler)
    if (this.button) {
      this.button.removeEventListener('click', this.clickHandler)
    }
  }
}

// Variable global para mantener la instancia del manager
let globalScrollTopManager: ScrollTopManager | null = null

/**
 * Función de conveniencia para inicializar el ScrollTop
 * Maneja correctamente la navegación SPA de Astro
 */
export function initScrollTop(config?: ScrollTopConfig): ScrollTopManager {
  // Limpiar manager anterior si existe
  if (globalScrollTopManager) {
    globalScrollTopManager.destroy()
  }

  const manager = new ScrollTopManager(config)
  globalScrollTopManager = manager

  // Función para inicializar el manager
  const initManager = () => {
    manager.init()
  }

  // Inicializar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initManager)
  } else {
    initManager()
  }

  return manager
}

/**
 * Función para manejar transiciones de páginas en Astro
 * Se debe llamar en el evento astro:page-load
 */
export function reinitScrollTop(config?: ScrollTopConfig): void {
  if (globalScrollTopManager) {
    globalScrollTopManager.destroy()
  }
  initScrollTop(config)
}
