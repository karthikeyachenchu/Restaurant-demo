import { motion } from 'framer-motion'
import { useMemo } from 'react'

// Professional cubic-bezier easing curves
const easing = {
  smooth: [0.25, 0.1, 0.25, 1],
  elegant: [0.6, 0.05, 0.01, 0.9],
  spring: { type: 'spring', stiffness: 100, damping: 15 },
}

// Refined particle component with organic movement
const Particle = ({ delay, duration, size, x, y }) => (
  <motion.div
    className="absolute rounded-full"
    style={{
      width: size,
      height: size,
      left: `${x}%`,
      top: `${y}%`,
      background: `radial-gradient(circle, rgba(212, 160, 18, 0.9) 0%, rgba(212, 160, 18, 0.4) 40%, transparent 70%)`,
    }}
    initial={{ opacity: 0, scale: 0, y: 0 }}
    animate={{
      opacity: [0, 0.8, 0.6, 0],
      scale: [0, 1, 0.8, 0],
      y: [0, -80, -160],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: 'easeOut',
    }}
  />
)

const Loader = () => {
  // Generate particles with useMemo for performance
  const particles = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      delay: Math.random() * 3,
      duration: 4 + Math.random() * 3,
      size: 2 + Math.random() * 3,
      x: 20 + Math.random() * 60,
      y: 50 + Math.random() * 30,
    })), []
  )

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.6, ease: easing.elegant }}
    >
      {/* Refined dark background with layered gradients */}
      <div className="absolute inset-0 bg-dark-950">
        {/* Primary ambient glow */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(212, 160, 18, 0.04) 0%, transparent 60%)',
          }}
          animate={{
            opacity: [0.4, 0.7, 0.4],
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Secondary subtle glow */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 30% 70%, rgba(212, 160, 18, 0.02) 0%, transparent 40%)',
          }}
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <Particle key={p.id} {...p} />
        ))}
      </div>

      {/* Main loader content with refined positioning */}
      <div className="relative">
        {/* Outer decorative rings with staggered animation */}
        <motion.div
          className="absolute -inset-12"
          initial={{ opacity: 0, scale: 0.9, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.15, ease: easing.elegant }}
        >
          <motion.div
            className="w-full h-full rounded-full border border-gold-500/[0.07]"
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-3 rounded-full border border-gold-500/[0.1]"
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-6 rounded-full border border-gold-500/[0.05]"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>

        {/* Primary ring with gradient border */}
        <motion.div
          className="w-28 h-28 rounded-full relative"
          style={{
            background: 'linear-gradient(135deg, rgba(212, 160, 18, 0.15) 0%, transparent 50%)',
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: easing.smooth }}
        >
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              border: '1px solid',
              borderImage: 'linear-gradient(135deg, rgba(212, 160, 18, 0.5) 0%, rgba(212, 160, 18, 0.1) 50%, rgba(212, 160, 18, 0.3) 100%) 1',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />
          {/* Inner rotating accent */}
          <motion.div
            className="absolute inset-1 rounded-full border border-gold-400/40"
            animate={{ rotate: -360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>

        {/* Center element with refined glow */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ ...easing.spring, delay: 0.35 }}
        >
          <motion.div
            className="w-3 h-3 relative"
            animate={{
              scale: [1, 1.15, 1],
              opacity: [1, 0.8, 1]
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: easing.smooth }}
          >
            <div className="absolute inset-0 bg-gold-400 rounded-full" />
            <div className="absolute -inset-1 bg-gold-400/50 rounded-full blur-sm" />
            <div className="absolute -inset-2 bg-gold-300/30 rounded-full blur-md" />
          </motion.div>
        </motion.div>

        {/* Logo text with refined animation */}
        <motion.div
          className="absolute top-full left-0 right-0 mt-12 flex justify-center"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: easing.elegant }}
        >
          <motion.span
            className="font-display text-3xl md:text-4xl tracking-[0.35em] gold-text relative whitespace-nowrap"
            initial={{ letterSpacing: '0.6em', opacity: 0 }}
            animate={{ letterSpacing: '0.35em', opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.65, ease: easing.elegant }}
          >
            AURUM
          </motion.span>
          {/* Refined glow effect */}
          <motion.div
            className="absolute inset-0 blur-2xl bg-gradient-to-r from-transparent via-gold-500/15 to-transparent -z-10"
            animate={{ opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        {/* Tagline with staggered reveal */}
        <motion.div
          className="absolute top-full left-0 right-0 mt-24 flex justify-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: easing.smooth }}
        >
          <p className="text-gold-400/50 text-[10px] md:text-xs tracking-[0.25em] uppercase whitespace-nowrap font-light">
            Fine Dining Excellence
          </p>
        </motion.div>
      </div>

      {/* Refined decorative corner elements */}
      {[['top-8 left-8', ''], ['top-8 right-8', 'scale-x-[-1]'], ['bottom-8 left-8', 'scale-y-[-1]'], ['bottom-8 right-8', 'scale-[-1]']].map(([position, flip], i) => (
        <motion.div
          key={position}
          className={`absolute ${position} w-20 h-20 ${flip}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 + i * 0.05, duration: 0.5 }}
        >
          <motion.div
            className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-gold-500/40 via-gold-500/20 to-transparent"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.7 + i * 0.05, ease: easing.smooth }}
          />
          <motion.div
            className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-gold-500/40 via-gold-500/20 to-transparent"
            initial={{ scaleY: 0, originY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.7, delay: 0.7 + i * 0.05, ease: easing.smooth }}
          />
        </motion.div>
      ))}

      {/* Subtle vertical accent lines */}
      <motion.div
        className="absolute left-1/2 top-[15%] -translate-x-1/2 w-px origin-top"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.9, delay: 0.45, ease: easing.smooth }}
      >
        <div className="w-full h-24 bg-gradient-to-b from-transparent via-gold-500/30 to-transparent" />
      </motion.div>
      <motion.div
        className="absolute left-1/2 bottom-[15%] -translate-x-1/2 w-px origin-bottom"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.9, delay: 0.45, ease: easing.smooth }}
      >
        <div className="w-full h-24 bg-gradient-to-t from-transparent via-gold-500/30 to-transparent" />
      </motion.div>
    </motion.div>
  )
}

export default Loader
