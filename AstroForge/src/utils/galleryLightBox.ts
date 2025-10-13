import PhotoSwipeLightbox from 'photoswipe/lightbox'

const lightBox = new PhotoSwipeLightbox({
  gallery: '#gallery', // ID del contenedor de la galería
  children: 'a', // Selector de los elementos que abren el lightbox
  pswpModule: () => import('photoswipe'), // Importa el módulo de PhotoSwipe
  showHideAnimationType: 'fade', // Tipo de animación al mostrar/ocultar
  bgOpacity: 0.8 // Opacidad del fondo
})
lightBox.init()

export default lightBox
