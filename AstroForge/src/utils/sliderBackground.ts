const useSlideshow = true

interface SlideShowManager {
  slides: NodeListOf<Element>
  currentSlide: number
  isIntersecting: boolean
  interval: ReturnType<typeof setInterval> | null
  observer: IntersectionObserver | null
  isTransitioning: boolean
}

function initOptimizedSlideshow() {
  console.log('🎬 Inicializando slideshow...')
  const slides = document.querySelectorAll('.slideshow-bg')
  console.log(`🎞️ Encontradas ${slides.length} slides`)

  if (slides.length <= 1) {
    console.log('❌ No hay suficientes slides para el slideshow')
    return
  }

  const manager: SlideShowManager = {
    slides,
    currentSlide: 0,
    isIntersecting: false,
    interval: null,
    observer: null,
    isTransitioning: false
  }

  // Limpiar intervalo existente si existe
  if ((window as any).slideshowInterval) {
    clearInterval((window as any).slideshowInterval)
    ;(window as any).slideshowInterval = null
  }

  // Función para realizar la transición fluida mejorada
  function transitionToSlide(nextSlide: number) {
    if (manager.isTransitioning || nextSlide === manager.currentSlide) return

    console.log(`🔄 Transición de slide ${manager.currentSlide} a ${nextSlide}`)
    manager.isTransitioning = true
    const currentSlideElement = manager.slides[manager.currentSlide]
    const nextSlideElement = manager.slides[nextSlide]

    // Control estricto: asegurar que TODOS los slides estén en estado base
    manager.slides.forEach((slide, index) => {
      slide.classList.remove('active', 'exiting')
      // Forzar estado oculto para todos excepto el que va a ser activo
      if (index !== nextSlide) {
        ;(slide as HTMLElement).style.opacity = '0'
        ;(slide as HTMLElement).style.zIndex = '0'
      }
    })

    // Preparar slide actual para salida
    currentSlideElement.classList.add('exiting')
    ;(currentSlideElement as HTMLElement).style.zIndex = '2'

    // Preparar siguiente slide para entrada
    nextSlideElement.classList.remove('exiting')
    ;(nextSlideElement as HTMLElement).style.opacity = '0'
    ;(nextSlideElement as HTMLElement).style.zIndex = '3'

    // Activar el siguiente slide con control directo
    setTimeout(() => {
      nextSlideElement.classList.add('active')
      ;(nextSlideElement as HTMLElement).style.opacity = '1'
      manager.currentSlide = nextSlide

      // Limpiar después de la transición completa
      setTimeout(() => {
        currentSlideElement.classList.remove('exiting')
        ;(currentSlideElement as HTMLElement).style.opacity = '0'
        ;(currentSlideElement as HTMLElement).style.zIndex = '0'
        manager.isTransitioning = false
        console.log(
          `✅ Transición completada, slide actual: ${manager.currentSlide}`
        )
      }, 1800)
    }, 150)
  } // Función para precargar imágenes
  function preloadNextImages() {
    const nextIndex = (manager.currentSlide + 1) % manager.slides.length
    const nextSlide = manager.slides[nextIndex]
    const lazyImages = nextSlide.querySelectorAll('img[loading="lazy"]')

    lazyImages.forEach(img => {
      const imgElement = img as HTMLImageElement
      if (imgElement.loading === 'lazy') {
        imgElement.loading = 'eager'
      }
    })
  }

  // Resetear todas las slides con control estricto del estado inicial
  manager.slides.forEach((slide, index) => {
    slide.classList.remove('active', 'exiting')
    const slideElement = slide as HTMLElement

    if (index === 0) {
      // Solo el primer slide debe estar activo al inicio
      slide.classList.add('active')
      slideElement.style.opacity = '1'
      slideElement.style.zIndex = '3'
    } else {
      // Todos los demás slides completamente ocultos
      slideElement.style.opacity = '0'
      slideElement.style.zIndex = '0'
    }
  })

  console.log(`🎯 Estado inicial: slide ${manager.currentSlide} activo`)

  // Intersection Observer mejorado
  manager.observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        manager.isIntersecting = entry.isIntersecting

        if (manager.isIntersecting && !manager.interval) {
          // Precargar próximas imágenes cuando el slideshow es visible
          preloadNextImages()

          // Iniciar slideshow con transiciones mejoradas
          manager.interval = setInterval(() => {
            if (manager.isIntersecting && !manager.isTransitioning) {
              const nextSlide =
                (manager.currentSlide + 1) % manager.slides.length
              transitionToSlide(nextSlide)

              // Precargar la siguiente imagen
              setTimeout(preloadNextImages, 500)
            }
          }, 5000) // 5 segundos para mejor apreciación

          // Almacenar referencia global para limpieza
          ;(window as any).slideshowInterval = manager.interval
        } else if (!manager.isIntersecting && manager.interval) {
          // Pausar slideshow cuando no es visible
          clearInterval(manager.interval)
          manager.interval = null
          ;(window as any).slideshowInterval = null
        }
      })
    },
    {
      threshold: 0.2, // Activar cuando 20% del header es visible
      rootMargin: '50px 0px -50px 0px' // Margen optimizado
    }
  )

  // Observar el header o contenedor del slideshow
  const header =
    document.querySelector('header') ||
    document.querySelector('.slideshow-bg')?.parentElement
  if (header) {
    manager.observer.observe(header)
  }

  // Optimización para dispositivos móviles
  function handleMobileOptimization() {
    const isMobile = window.innerWidth <= 768

    if (isMobile) {
      // Reducir frecuencia en móviles para ahorrar batería
      if (manager.interval) {
        clearInterval(manager.interval)
        manager.interval = setInterval(() => {
          if (manager.isIntersecting && !manager.isTransitioning) {
            const nextSlide = (manager.currentSlide + 1) % manager.slides.length
            transitionToSlide(nextSlide)
          }
        }, 6000) // 6 segundos en móviles
        ;(window as any).slideshowInterval = manager.interval
      }
    }
  }

  // Manejar cambios de orientación y redimensionamiento
  window.addEventListener('resize', handleMobileOptimization)
  window.addEventListener('orientationchange', handleMobileOptimization)

  // Limpiar recursos al salir de la página
  function cleanup() {
    if (manager.observer) {
      manager.observer.disconnect()
    }
    if (manager.interval) {
      clearInterval(manager.interval)
    }
    if ((window as any).slideshowInterval) {
      clearInterval((window as any).slideshowInterval)
      ;(window as any).slideshowInterval = null
    }
    window.removeEventListener('resize', handleMobileOptimization)
    window.removeEventListener('orientationchange', handleMobileOptimization)
  }

  document.addEventListener('astro:before-preparation', cleanup)
  window.addEventListener('beforeunload', cleanup)
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', initOptimizedSlideshow)

// Ejecutar después de transiciones de Astro
document.addEventListener('astro:page-load', initOptimizedSlideshow)
