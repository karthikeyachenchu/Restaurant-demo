import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef } from 'react'
import { Sparkles, Crown, Diamond, Gem } from 'lucide-react'

// Professional easing curves
const easing = {
  smooth: [0.25, 0.1, 0.25, 1],
  elegant: [0.6, 0.05, 0.01, 0.9],
}

const experiences = [
  {
    icon: Crown,
    title: 'Private Dining',
    description: 'Exclusive private rooms for intimate gatherings and celebrations, with personalized menus crafted by our executive chef.',
    features: ['Up to 20 guests', 'Custom menu design', 'Dedicated service team'],
  },
  {
    icon: Diamond,
    title: 'Chef\'s Table',
    description: 'An immersive culinary journey at the heart of our kitchen, watching our chefs create masterpieces before your eyes.',
    features: ['8 seats available', '10-course tasting menu', 'Wine pairing available'],
  },
  {
    icon: Gem,
    title: 'Wine Tasting',
    description: 'Explore our extensive cellar with guided tastings led by our master sommelier in our intimate wine room.',
    features: ['Curated selections', 'Sommelier guidance', 'Artisanal cheese pairings'],
  },
  {
    icon: Sparkles,
    title: 'Special Events',
    description: 'From anniversaries to proposals, we create unforgettable moments with bespoke arrangements and impeccable service.',
    features: ['Floral arrangements', 'Photography services', 'Custom celebrations'],
  },
]

const Experience = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section id="experience" ref={containerRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Refined parallax background */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/95 to-dark-950" />
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-gold-500/[0.03] to-transparent" />
      </motion.div>

      {/* Refined decorative elements */}
      <div className="absolute top-1/4 left-0 w-48 md:w-64 h-48 md:h-64 opacity-60">
        <div className="w-full h-full rounded-full border border-gold-500/[0.06]" />
        <div className="absolute inset-3 md:inset-4 rounded-full border border-gold-500/[0.04]" />
      </div>
      <div className="absolute bottom-1/4 right-0 w-36 md:w-48 h-36 md:h-48 opacity-60">
        <div className="w-full h-full rounded-full border border-gold-500/[0.06]" />
        <div className="absolute inset-3 md:inset-4 rounded-full border border-gold-500/[0.04]" />
      </div>

      <div ref={ref} className="container-width relative z-10">
        {/* Section Header with refined typography */}
        <div className="text-center mb-14 md:mb-20">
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
            <span className="text-gold-400/80 tracking-[0.25em] md:tracking-[0.3em] uppercase text-xs md:text-sm font-light">Beyond Dining</span>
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
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white mb-4 md:mb-6"
          >
            Exclusive <span className="gold-text relative">
              Experiences
              <motion.div
                className="absolute inset-0 blur-3xl bg-gradient-to-r from-transparent via-gold-500/15 to-transparent -z-10"
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3, ease: easing.elegant }}
            className="text-sm md:text-base lg:text-lg text-white/45 max-w-xl md:max-w-2xl mx-auto leading-relaxed"
          >
            Elevate your dining journey with our curated experiences, designed to create
            lasting memories and extraordinary moments.
          </motion.p>
        </div>

        {/* Experience Cards with refined styling */}
        <div className="grid md:grid-cols-2 gap-5 md:gap-6 lg:gap-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.title}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.35 + index * 0.08, ease: easing.elegant }}
              className="group relative"
            >
              <div className="relative p-6 md:p-8 glass-gold rounded-sm overflow-hidden cursor-default">
                {/* Refined glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold-500/[0.03] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                {/* Icon */}
                <div className="relative mb-5 md:mb-6">
                  <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full border border-gold-500/25 flex items-center justify-center group-hover:border-gold-400/40 transition-colors duration-300">
                    <experience.icon className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-gold-400/80 group-hover:text-gold-400 transition-colors duration-300" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-display text-xl md:text-2xl text-white mb-3 md:mb-4 group-hover:text-gold-400/90 transition-colors duration-300">
                  {experience.title}
                </h3>

                <p className="text-white/55 text-sm md:text-base mb-5 md:mb-6 leading-relaxed">
                  {experience.description}
                </p>

                {/* Features */}
                <ul className="space-y-1.5 md:space-y-2">
                  {experience.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5 text-xs md:text-sm text-white/40">
                      <span className="w-1 h-1 md:w-1.5 md:h-1.5 bg-gold-500/40 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Refined corner accent */}
                <div className="absolute top-0 right-0 w-16 md:w-20 h-16 md:h-20 overflow-hidden">
                  <div className="absolute top-0 right-0 w-px h-10 md:h-12 bg-gradient-to-b from-gold-500/30 to-transparent" />
                  <div className="absolute top-0 right-0 h-px w-10 md:w-12 bg-gradient-to-l from-gold-500/30 to-transparent" />
                </div>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-6 right-6 md:left-8 md:right-8 h-px bg-gradient-to-r from-transparent via-gold-500/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA with refined styling */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7, ease: easing.elegant }}
          className="text-center mt-12 md:mt-16"
        >
          <p className="text-white/35 text-xs md:text-sm mb-5 md:mb-6 tracking-wide">
            Interested in a bespoke experience? Our concierge team is at your service.
          </p>
          <motion.a
            href="#reservations"
            className="btn-primary text-xs tracking-wider"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Inquire Now
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
