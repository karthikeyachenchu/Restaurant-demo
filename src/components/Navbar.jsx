import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

// Professional easing curves
const easing = {
  smooth: [0.25, 0.1, 0.25, 1],
  elegant: [0.6, 0.05, 0.01, 0.9],
}

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Experience', href: '#experience' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reservations', href: '#reservations' },
  ]

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.4, ease: easing.elegant }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${isScrolled
        ? 'py-3 bg-dark-950/95 backdrop-blur-xl border-b border-gold-500/[0.08] shadow-2xl shadow-dark-950/30'
        : 'py-5 bg-transparent'
        }`}
    >
      {/* Refined ambient glow on scroll */}
      <AnimatePresence>
        {isScrolled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, rgba(212, 160, 18, 0.02) 0%, transparent 100%)',
            }}
          />
        )}
      </AnimatePresence>

      <div className="container-width flex items-center justify-between relative z-10">
        {/* Logo with refined hover */}
        <motion.a
          href="#home"
          className="font-display text-xl md:text-2xl tracking-[0.18em] gold-text relative group"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2 }}
        >
          <span className="relative z-10">AURUM</span>
          <motion.div
            className="absolute inset-0 blur-2xl bg-gradient-to-r from-transparent via-gold-500/25 to-transparent -z-10"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          />
        </motion.a>

        {/* Desktop Navigation with refined styling */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="relative text-[13px] text-white/60 hover:text-gold-400 transition-colors duration-300 tracking-[0.08em] uppercase group py-2"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.08, ease: easing.elegant }}
            >
              <span className="relative z-10">{link.name}</span>
              {/* Refined animated underline */}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-gold-400/80 to-gold-500/60 group-hover:w-full transition-all duration-300 ease-out" />
              {/* Subtle hover glow */}
              <motion.div
                className="absolute inset-0 -m-1.5 rounded-md bg-gold-500/[0.03] -z-10"
                initial={{ opacity: 0, scale: 0.9 }}
                whileHover={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.15 }}
              />
            </motion.a>
          ))}
        </div>

        {/* CTA Button with refined styling */}
        <motion.a
          href="#reservations"
          className="hidden lg:flex items-center gap-2 px-5 py-2 text-[11px] font-medium border border-gold-500/40 text-gold-400/90 hover:text-gold-400 hover:bg-gold-500/[0.08] hover:border-gold-400/60 transition-all duration-300 tracking-[0.12em] uppercase group relative overflow-hidden rounded-sm"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, ease: easing.elegant }}
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="relative z-10">RESERVE</span>
          {/* Refined button glow effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-gold-500/0 via-gold-500/[0.08] to-gold-500/0"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.5, ease: easing.smooth }}
          />
        </motion.a>

        {/* Mobile Menu Button with refined animation */}
        <motion.button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden relative w-9 h-9 flex items-center justify-center text-gold-400/80 border border-gold-500/25 rounded-sm hover:border-gold-400/40 hover:text-gold-400 transition-colors duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Toggle menu"
        >
          <AnimatePresence mode="wait">
            {isMobileMenuOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2, ease: easing.smooth }}
              >
                <X className="w-4 h-4" />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0, scale: 0.8 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2, ease: easing.smooth }}
              >
                <Menu className="w-4 h-4" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile Menu with refined animation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: easing.elegant }}
            className="lg:hidden bg-dark-950/98 backdrop-blur-xl border-t border-gold-500/[0.08]"
          >
            <div className="container-width py-6 flex flex-col gap-1">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base text-white/60 hover:text-gold-400 transition-colors duration-300 tracking-[0.1em] uppercase py-3.5 px-4 hover:bg-gold-500/[0.04] rounded-sm relative group"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.06, ease: easing.smooth }}
                >
                  <span className="relative z-10">{link.name}</span>
                  <motion.div
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-0 bg-gold-400/60 group-hover:h-3/4 transition-all duration-300 rounded-full"
                  />
                </motion.a>
              ))}
              <motion.a
                href="#reservations"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-5 px-6 py-3.5 text-center text-[11px] font-medium border border-gold-500/35 text-gold-400/90 hover:text-gold-400 hover:bg-gold-500/[0.06] hover:border-gold-400/50 transition-all duration-300 tracking-[0.15em] uppercase relative overflow-hidden rounded-sm"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, ease: easing.smooth }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">RESERVE</span>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
