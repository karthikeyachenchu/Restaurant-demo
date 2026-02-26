import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronDown, Award, Star, Users } from 'lucide-react'
import { useRef, useMemo } from 'react'

// Professional easing curves
const easing = {
  smooth: [0.25, 0.1, 0.25, 1],
  elegant: [0.6, 0.05, 0.01, 0.9],
}

// Refined floating particle with organic movement
const FloatingParticle = ({ delay, duration, size, x, y }) => (
  <motion.div
    className="absolute rounded-full"
    style={{
      width: size,
      height: size,
      left: `${x}%`,
      top: `${y}%`,
      background: `radial-gradient(circle, rgba(212, 160, 18, 0.7) 0%, rgba(212, 160, 18, 0.3) 40%, transparent 70%)`,
    }}
    initial={{ opacity: 0, y: 0, scale: 0 }}
    animate={{
      opacity: [0, 0.7, 0.5, 0],
      y: [-20, -120, -200],
      scale: [0, 1, 0.8, 0],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: 'easeOut',
    }}
  />
)

// Subtle floating geometric accent
const FloatingShape = ({ style, delay, duration }) => (
  <motion.div
    className="absolute border border-gold-500/15"
    style={style}
    initial={{ opacity: 0, rotate: 0, scale: 0.8 }}
    animate={{
      opacity: [0, 0.4, 0.2, 0],
      rotate: [0, 180, 360],
      scale: [0.8, 1, 0.8],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: 'linear',
    }}
  />
)

const Hero = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const stats = [
    { icon: Award, value: '15+', label: 'Years of Excellence' },
    { icon: Star, value: '3', label: 'Michelin Stars' },
    { icon: Users, value: '50K+', label: 'Happy Guests' },
  ]

  // Generate particles once
  const particles = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      delay: Math.random() * 5,
      duration: 6 + Math.random() * 4,
      size: 3 + Math.random() * 6,
      x: Math.random() * 100,
      y: 60 + Math.random() * 40,
    })), []
  )

  // Floating shapes
  const shapes = useMemo(() => [
    { style: { width: 60, height: 60, left: '10%', top: '30%' }, delay: 0, duration: 15 },
    { style: { width: 40, height: 40, left: '85%', top: '40%' }, delay: 2, duration: 12 },
    { style: { width: 80, height: 80, left: '20%', top: '70%' }, delay: 4, duration: 18 },
    { style: { width: 30, height: 30, left: '75%', top: '65%' }, delay: 1, duration: 10 },
    { style: { width: 50, height: 50, left: '5%', top: '55%' }, delay: 3, duration: 14 },
    { style: { width: 25, height: 25, left: '90%', top: '25%' }, delay: 5, duration: 11 },
  ], [])

  return (
    <section id="home" ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with parallax effect */}
      <motion.div
        className="absolute inset-0"
        style={{ y }}
      >
        <img
          src="https://images.unsplash.com/photo-1414235077429-627a6bb5798b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Fine dining ambiance"
          className="w-full h-full object-cover scale-105"
        />
        {/* Layered gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950/90 via-dark-950/75 to-dark-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/50 via-transparent to-dark-950/50" />
        {/* Bottom fade for seamless transition */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-dark-950 to-transparent" />
      </motion.div>

      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950/30 via-transparent to-dark-950/50" />

        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Decorative grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(212, 160, 18, 0.03) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(212, 160, 18, 0.03) 1px, transparent 1px)`,
            backgroundSize: '100px 100px'
          }} />
        </div>

        {/* Refined ambient glow orbs */}
        <motion.div
          className="absolute top-1/3 -left-24 w-80 h-80 rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(212, 160, 18, 0.12) 0%, transparent 60%)',
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/3 -right-24 w-64 h-64 rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(212, 160, 18, 0.08) 0%, transparent 60%)',
          }}
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Subtle center ambient glow */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(212, 160, 18, 0.04) 0%, transparent 50%)',
          }}
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map((p) => (
            <FloatingParticle key={p.id} {...p} />
          ))}
        </div>

        {/* Floating geometric shapes */}
        {shapes.map((shape, i) => (
          <FloatingShape key={i} {...shape} />
        ))}
      </div>

      {/* Content with refined typography */}
      <motion.div
        ref={ref}
        style={{ opacity }}
        className="relative z-10 container-width text-center px-4 md:px-8"
      >
        {/* Elegant decorative element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: easing.elegant }}
          className="flex items-center justify-center gap-4 md:gap-6 mb-8"
        >
          <motion.div
            className="w-12 md:w-16 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-gold-500/60"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: easing.smooth }}
          />
          <motion.div
            className="w-1.5 h-1.5 rotate-45 bg-gold-500/80"
            initial={{ scale: 0, rotate: 0 }}
            animate={inView ? { scale: 1, rotate: 45 } : {}}
            transition={{ duration: 0.4, delay: 0.35, ease: easing.elegant }}
          />
          <motion.div
            className="w-12 md:w-16 h-px bg-gradient-to-l from-transparent via-gold-500/40 to-gold-500/60"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: easing.smooth }}
          />
        </motion.div>

        {/* Subtitle with refined spacing */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25, ease: easing.elegant }}
          className="text-gold-400/80 tracking-[0.3em] md:tracking-[0.4em] uppercase text-xs md:text-sm mb-5 font-light"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            Est. 2009
          </motion.span>
          <span className="mx-2 md:mx-3 text-gold-500/40">•</span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            Fine Dining
          </motion.span>
        </motion.p>

        {/* Main Title with refined typography */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.5, ease: easing.elegant }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold tracking-tight mb-5 leading-[1.1]"
        >
          <motion.span
            className="block text-white/95"
            initial={{ opacity: 0, x: -25, y: 10 }}
            animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.55, ease: easing.elegant }}
          >
            Where Culinary
          </motion.span>
          <motion.span
            className="block gold-text relative mt-1"
            initial={{ opacity: 0, x: 25, y: 10 }}
            animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.65, ease: easing.elegant }}
          >
            Art Meets Excellence
            {/* Subtle glow effect */}
            <motion.div
              className="absolute inset-0 blur-3xl bg-gradient-to-r from-transparent via-gold-500/15 to-transparent -z-10"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.span>
        </motion.h1>

        {/* Description with improved readability */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.75, ease: easing.elegant }}
          className="text-base md:text-lg lg:text-xl text-white/55 max-w-xl md:max-w-2xl mx-auto mb-10 md:mb-12 leading-relaxed font-light"
        >
          Experience an extraordinary journey through exquisite flavors, impeccable service,
          and an ambiance that defines luxury dining at its finest.
        </motion.p>

        {/* CTA Buttons with refined hover states */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.9, ease: easing.elegant }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-14 md:mb-16"
        >
          <motion.a
            href="#reservations"
            className="btn-primary relative overflow-hidden group min-w-[180px]"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Reserve Your Table</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-gold-300 to-gold-500"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.4, ease: easing.smooth }}
            />
          </motion.a>
          <motion.a
            href="#menu"
            className="btn-secondary relative overflow-hidden group min-w-[180px]"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Explore Menu</span>
          </motion.a>
        </motion.div>

        {/* Stats with refined presentation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 1.1, ease: easing.elegant }}
          className="flex flex-wrap items-center justify-center gap-6 md:gap-10 lg:gap-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 1.2 + index * 0.1, ease: easing.elegant }}
              className="flex items-center gap-3 group cursor-default"
            >
              <motion.div
                className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-gold-500/25 flex items-center justify-center group-hover:border-gold-400/40 transition-colors duration-300"
                whileHover={{ scale: 1.08 }}
              >
                <stat.icon className="w-4 h-4 md:w-5 md:h-5 text-gold-400/80" />
              </motion.div>
              <div className="text-left">
                <div className="font-display text-xl md:text-2xl lg:text-3xl gold-text">{stat.value}</div>
                <div className="text-[10px] md:text-xs text-white/40 tracking-wider uppercase">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Refined scroll indicator */}
      <motion.div
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.6, ease: easing.elegant }}
      >
        <motion.a
          href="#about"
          className="flex flex-col items-center gap-2 text-gold-400/50 hover:text-gold-400/80 transition-colors group"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-[10px] tracking-[0.25em] uppercase font-light">Scroll</span>
          <div className="relative">
            <motion.div
              className="w-5 h-8 md:w-6 md:h-10 rounded-full border border-gold-500/25 group-hover:border-gold-400/40 transition-colors flex items-start justify-center p-1"
            >
              <motion.div
                className="w-0.5 h-1.5 md:w-1 md:h-2 bg-gold-400/60 rounded-full"
                animate={{ y: [0, 10, 0], opacity: [0.8, 0.3, 0.8] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>
          </div>
        </motion.a>
      </motion.div>

      {/* Refined side decorations */}
      <div className="absolute left-6 lg:left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1, ease: easing.smooth }}
          className="w-px h-24 origin-center bg-gradient-to-b from-transparent via-gold-500/30 to-transparent"
        />
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 1.4, duration: 0.4, ease: easing.elegant }}
          className="w-1.5 h-1.5 rotate-45 bg-gold-500/40"
        />
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.5, ease: easing.smooth }}
          className="w-px h-14 origin-center bg-gradient-to-b from-gold-500/30 to-transparent"
        />
      </div>
      <div className="absolute right-6 lg:right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1, ease: easing.smooth }}
          className="w-px h-24 origin-center bg-gradient-to-b from-transparent via-gold-500/30 to-transparent"
        />
        <motion.div
          initial={{ scale: 0, rotate: 45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 1.4, duration: 0.4, ease: easing.elegant }}
          className="w-1.5 h-1.5 rotate-45 bg-gold-500/40"
        />
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.5, ease: easing.smooth }}
          className="w-px h-14 origin-center bg-gradient-to-b from-gold-500/30 to-transparent"
        />
      </div>
    </section>
  )
}

export default Hero
