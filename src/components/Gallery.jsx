import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

// Professional easing curves
const easing = {
  smooth: [0.25, 0.1, 0.25, 1],
  elegant: [0.6, 0.05, 0.01, 0.9],
}

const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Restaurant ambiance',
    category: 'Interior',
  },
  {
    src: 'https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Fine dining setup',
    category: 'Interior',
  },
  {
    src: 'https://images.pexels.com/photos/2284166/pexels-photo-2284166.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Signature dish',
    category: 'Cuisine',
  },
  {
    src: 'https://images.pexels.com/photos/2284166/pexels-photo-2284166.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Chef at work',
    category: 'Behind the Scenes',
  },
  {
    src: 'https://images.pexels.com/photos/6157049/pexels-photo-6157049.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Wine selection',
    category: 'Wine Cellar',
  },
  {
    src: 'https://images.pexels.com/photos/4033636/pexels-photo-4033636.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Plating art',
    category: 'Cuisine',
  },
  {
    src: 'https://images.pexels.com/photos/1579739/pexels-photo-1579739.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Bar area',
    category: 'Interior',
  },
  {
    src: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Dessert presentation',
    category: 'Cuisine',
  },
]

const Gallery = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [selectedImage, setSelectedImage] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openLightbox = (index) => {
    setCurrentIndex(index)
    setSelectedImage(galleryImages[index])
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const navigatePrev = () => {
    const newIndex = currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1
    setCurrentIndex(newIndex)
    setSelectedImage(galleryImages[newIndex])
  }

  const navigateNext = () => {
    const newIndex = currentIndex === galleryImages.length - 1 ? 0 : currentIndex + 1
    setCurrentIndex(newIndex)
    setSelectedImage(galleryImages[newIndex])
  }

  return (
    <section id="gallery" className="relative py-24 md:py-32 bg-dark-900/25">
      {/* Subtle background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(212, 160, 18, 0.02) 0%, transparent 50%)',
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div ref={ref} className="container-width relative z-10">
        {/* Section Header with refined typography */}
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: easing.elegant }}
            className="flex items-center justify-center gap-3 md:gap-4 mb-5"
          >
            <motion.div
              className="w-10 md:w-16 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-gold-500/50"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.15, ease: easing.smooth }}
            />
            <span className="text-gold-400/80 tracking-[0.25em] md:tracking-[0.3em] uppercase text-xs md:text-sm font-light">Visual Journey</span>
            <motion.div
              className="w-10 md:w-16 h-px bg-gradient-to-l from-transparent via-gold-500/40 to-gold-500/50"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.15, ease: easing.smooth }}
            />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: easing.elegant }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white"
          >
            Our <span className="gold-text relative">
              Gallery
              <motion.div
                className="absolute inset-0 blur-3xl bg-gradient-to-r from-transparent via-gold-500/15 to-transparent -z-10"
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </motion.h2>
        </div>

        {/* Gallery Grid with refined hover effects */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.3, ease: easing.elegant }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.25 + index * 0.04, ease: easing.elegant }}
              className={`relative overflow-hidden rounded-sm cursor-pointer group ${index === 0 || index === 5 ? 'col-span-2 row-span-2' : ''
                }`}
              onClick={() => openLightbox(index)}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
            >
              <div className="aspect-square">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Refined overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/95 via-dark-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-3 md:bottom-4 left-3 md:left-4 right-3 md:right-4">
                  <p className="text-[10px] md:text-xs text-gold-400/80 tracking-wider uppercase mb-0.5">{image.category}</p>
                  <p className="text-white font-display text-sm md:text-lg">{image.alt}</p>
                </div>
              </div>

              {/* Refined border on hover */}
              <div className="absolute inset-0 border border-gold-500/0 group-hover:border-gold-500/25 transition-colors duration-300 rounded-sm" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Refined Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-dark-950/98 backdrop-blur-md"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <motion.button
              className="absolute top-4 md:top-6 right-4 md:right-6 p-2 text-white/50 hover:text-gold-400 transition-colors z-10"
              onClick={closeLightbox}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Close"
            >
              <X className="w-5 h-5 md:w-6 md:h-6" />
            </motion.button>

            {/* Navigation */}
            <motion.button
              className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 p-2 text-white/50 hover:text-gold-400 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); navigatePrev(); }}
              whileHover={{ scale: 1.1, x: -2 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </motion.button>
            <motion.button
              className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 p-2 text-white/50 hover:text-gold-400 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); navigateNext(); }}
              whileHover={{ scale: 1.1, x: 2 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
            </motion.button>

            {/* Image with refined animation */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: easing.elegant }}
              className="max-w-5xl max-h-[85vh] p-3 md:p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full max-h-[70vh] object-contain rounded-sm"
              />
              <div className="text-center mt-3 md:mt-4">
                <p className="text-gold-400/80 text-xs md:text-sm tracking-wider uppercase">{selectedImage.category}</p>
                <p className="text-white font-display text-lg md:text-xl mt-1">{selectedImage.alt}</p>
              </div>
            </motion.div>

            {/* Refined counter */}
            <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 text-white/30 text-xs md:text-sm tracking-wider">
              {currentIndex + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Gallery
