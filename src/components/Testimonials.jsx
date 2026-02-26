import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    name: 'Victoria Sterling',
    title: 'Food Critic, The Guardian',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'An extraordinary culinary journey that transcends the ordinary. Each dish is a masterpiece, a symphony of flavors that dances on the palate. Aurum has redefined what fine dining means in the modern era.',
  },
  {
    name: 'James Wellington',
    title: 'CEO, Wellington Group',
    image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'I\'ve hosted countless business dinners here, and each time, Aurum exceeds expectations. The private dining experience is unmatched, and the attention to detail is simply remarkable.',
  },
  {
    name: 'Isabella Fontaine',
    title: 'Michelin Guide Inspector',
    image: 'https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'Aurum represents the pinnacle of gastronomic excellence. The chef\'s table experience offers an intimate glimpse into the artistry that makes this restaurant truly exceptional.',
  },
  {
    name: 'Alexander Hayes',
    title: 'Wine Enthusiast Magazine',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'The wine program at Aurum is nothing short of extraordinary. The sommelier\'s expertise and the carefully curated cellar make this a destination for any serious wine connoisseur.',
  },
]

const Testimonials = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
    }, 8000)
    return () => clearInterval(timer)
  }, [])

  const navigate = (newDirection) => {
    setDirection(newDirection)
    if (newDirection === 1) {
      setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
    } else {
      setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
    }
  }

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction > 0 ? -100 : 100,
      opacity: 0,
    }),
  }

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/50 to-dark-950" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold-500/5 blur-3xl" />
      </div>

      <div ref={ref} className="container-width relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="divider-left" />
            <span className="text-gold-400 tracking-[0.3em] uppercase text-sm">Testimonials</span>
            <div className="divider-right" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="heading-lg text-white"
          >
            What Our <span className="gold-text">Guests Say</span>
          </motion.h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative h-[400px] md:h-[300px]">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="absolute inset-0"
              >
                <div className="glass-gold rounded-sm p-8 md:p-12 h-full flex flex-col justify-center">
                  {/* Quote icon */}
                  <Quote className="w-12 h-12 text-gold-500/30 mb-6" />

                  {/* Rating */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-gold-400 fill-gold-400" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="font-display text-xl md:text-2xl text-white/90 italic leading-relaxed mb-8">
                    "{testimonials[currentIndex].text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-gold-500/30"
                    />
                    <div>
                      <p className="font-display text-lg text-white">{testimonials[currentIndex].name}</p>
                      <p className="text-gold-400 text-sm">{testimonials[currentIndex].title}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={() => navigate(-1)}
              className="p-3 border border-gold-500/30 rounded-full text-gold-400 hover:bg-gold-500/10 hover:border-gold-400 transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1)
                    setCurrentIndex(index)
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex
                      ? 'w-8 bg-gold-400'
                      : 'bg-gold-500/30 hover:bg-gold-500/50'
                    }`}
                />
              ))}
            </div>

            <button
              onClick={() => navigate(1)}
              className="p-3 border border-gold-500/30 rounded-full text-gold-400 hover:bg-gold-500/10 hover:border-gold-400 transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
