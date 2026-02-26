import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef } from 'react'
import { ChefHat, Wine, Leaf, Clock } from 'lucide-react'

// Professional easing curves
const easing = {
  smooth: [0.25, 0.1, 0.25, 1],
  elegant: [0.6, 0.05, 0.01, 0.9],
}

const features = [
  {
    icon: ChefHat,
    title: 'Master Chefs',
    description: 'Our culinary team brings decades of experience from world-renowned kitchens.',
  },
  {
    icon: Leaf,
    title: 'Farm to Table',
    description: 'We source the finest local and seasonal ingredients from trusted artisans.',
  },
  {
    icon: Wine,
    title: 'Curated Wines',
    description: 'An extensive cellar featuring rare vintages and sommelier-selected pairings.',
  },
  {
    icon: Clock,
    title: 'Timeless Elegance',
    description: 'A sophisticated ambiance that has hosted dignitaries and celebrities alike.',
  },
]

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <section id="about" ref={containerRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Refined background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle ambient glow */}
        <motion.div
          className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(212, 160, 18, 0.025) 0%, transparent 60%)',
          }}
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          style={{ y, opacity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        >
          <div className="w-full h-full rounded-full border border-gold-500/[0.06]" />
          <div className="absolute inset-6 rounded-full border border-gold-500/[0.04]" />
          <div className="absolute inset-12 rounded-full border border-gold-500/[0.03]" />
        </motion.div>
        {/* Refined decorative lines */}
        <div className="absolute top-1/4 left-0 w-24 h-px bg-gradient-to-r from-gold-500/15 to-transparent" />
        <div className="absolute bottom-1/4 right-0 w-24 h-px bg-gradient-to-l from-gold-500/15 to-transparent" />
      </div>

      <div ref={ref} className="container-width relative z-10">
        {/* Section Header with refined typography */}
        <div className="text-center mb-16 md:mb-20">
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
            <span className="text-gold-400/80 tracking-[0.25em] md:tracking-[0.3em] uppercase text-xs md:text-sm font-light">Our Story</span>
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
            A Legacy of <span className="gold-text relative">
              Culinary Excellence
              <motion.div
                className="absolute inset-0 blur-3xl bg-gradient-to-r from-transparent via-gold-500/15 to-transparent -z-10"
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </motion.h2>
        </div>

        {/* Main Content with refined layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20 md:mb-24">
          {/* Image Grid with refined hover effects */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25, ease: easing.elegant }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <div className="space-y-3 md:space-y-4">
                <div className="aspect-[3/4] relative overflow-hidden rounded-sm group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-500/15 via-transparent to-dark-900/50 z-10" />
                  <img
                    src="https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Fine dining dish"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 border border-gold-500/20 rounded-sm group-hover:border-gold-500/30 transition-colors duration-300" />
                </div>
                <div className="aspect-square relative overflow-hidden rounded-sm group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-500/15 via-transparent to-dark-900/50 z-10" />
                  <img
                    src="https://images.pexels.com/photos/1579739/pexels-photo-1579739.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Restaurant interior"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 border border-gold-500/20 rounded-sm group-hover:border-gold-500/30 transition-colors duration-300" />
                </div>
              </div>
              <div className="pt-6 md:pt-8 space-y-3 md:space-y-4">
                <div className="aspect-square relative overflow-hidden rounded-sm group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-500/15 via-transparent to-dark-900/50 z-10" />
                  <img
                    src="https://images.pexels.com/photos/2284166/pexels-photo-2284166.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Chef plating"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 border border-gold-500/20 rounded-sm group-hover:border-gold-500/30 transition-colors duration-300" />
                </div>
                <div className="aspect-[3/4] relative overflow-hidden rounded-sm group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-500/15 via-transparent to-dark-900/50 z-10" />
                  <img
                    src="https://images.pexels.com/photos/6157049/pexels-photo-6157049.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Wine cellar"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 border border-gold-500/20 rounded-sm group-hover:border-gold-500/30 transition-colors duration-300" />
                </div>
              </div>
            </div>

            {/* Refined floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.55, ease: easing.elegant }}
              className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 glass-gold p-4 md:p-5 rounded-sm"
            >
              <div className="text-center">
                <div className="font-display text-3xl md:text-4xl gold-text">15+</div>
                <div className="text-[10px] md:text-xs text-white/50 tracking-wider uppercase mt-0.5">Years of Excellence</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text Content with refined typography */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35, ease: easing.elegant }}
            className="lg:pl-4"
          >
            <p className="text-base md:text-lg text-white/65 mb-5 leading-relaxed">
              Founded in 2009, Aurum emerged from a vision to create an unparalleled dining
              experience that celebrates the art of gastronomy. Our name, derived from the
              Latin word for gold, represents our commitment to excellence in every detail.
            </p>
            <p className="text-sm md:text-base text-white/45 mb-7 leading-relaxed">
              Under the guidance of Executive Chef Marcus Laurent, our kitchen transforms
              the finest ingredients into extraordinary culinary masterpieces. Each dish
              tells a story, blending traditional techniques with innovative approaches
              to create flavors that linger in memory long after the last bite.
            </p>

            {/* Refined Quote */}
            <blockquote className="relative pl-5 border-l-2 border-gold-500/40 mb-7">
              <p className="font-display text-lg md:text-xl italic text-white/75 leading-relaxed">
                "Cooking is an art, and like any art, it requires passion, precision,
                and a deep respect for the ingredients."
              </p>
              <footer className="mt-3 text-gold-400/80 text-xs md:text-sm tracking-wide">
                — Chef Marcus Laurent
              </footer>
            </blockquote>

            <a href="#experience" className="btn-secondary inline-block text-xs tracking-wider">
              Our Philosophy
            </a>
          </motion.div>
        </div>

        {/* Features Grid with refined cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.45 + index * 0.08, ease: easing.elegant }}
              className="group relative p-6 md:p-8 glass-gold rounded-sm cursor-default"
            >
              <feature.icon className="w-6 h-6 md:w-7 md:h-7 text-gold-400/80 mb-4 group-hover:scale-110 group-hover:text-gold-400 transition-all duration-300" />
              <h3 className="font-display text-lg md:text-xl text-white mb-2.5 group-hover:text-gold-400/90 transition-colors duration-300">{feature.title}</h3>
              <p className="text-white/45 text-sm leading-relaxed">{feature.description}</p>

              {/* Refined hover effect */}
              <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-gold-500/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
