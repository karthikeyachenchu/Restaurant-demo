import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react'

// Professional easing curves
const easing = {
  smooth: [0.25, 0.1, 0.25, 1],
  elegant: [0.6, 0.05, 0.01, 0.9],
}

const Footer = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Reservations', href: '#reservations' },
  ]

  const experiences = [
    { name: 'Private Dining', href: '#experience' },
    { name: "Chef's Table", href: '#experience' },
    { name: 'Wine Tasting', href: '#experience' },
    { name: 'Special Events', href: '#experience' },
  ]

  return (
    <footer ref={ref} className="relative bg-dark-950 pt-16 md:pt-20 pb-6 md:pb-8">
      {/* Refined top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="container-width relative z-10">
        {/* Main footer content with refined spacing */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12 mb-12 md:mb-16">
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: easing.elegant }}
          >
            <a href="#home" className="inline-block mb-4 md:mb-6">
              <span className="font-display text-2xl md:text-3xl tracking-[0.18em] gold-text">AURUM</span>
            </a>
            <p className="text-white/45 text-sm leading-relaxed mb-5 md:mb-6">
              An exquisite fine dining experience where culinary artistry meets
              timeless elegance. Established 2009.
            </p>

            {/* Social links with refined styling */}
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: '#' },
                { icon: Facebook, href: '#' },
                { icon: Twitter, href: '#' },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-9 h-9 rounded-full border border-gold-500/25 flex items-center justify-center text-gold-400/50 hover:text-gold-400 hover:border-gold-400/40 transition-all duration-300"
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-3.5 h-3.5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links with refined styling */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.08, ease: easing.elegant }}
          >
            <h4 className="font-display text-base md:text-lg text-white mb-4 md:mb-6 tracking-wide">Quick Links</h4>
            <ul className="space-y-2.5 md:space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/45 hover:text-gold-400 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-gold-400/60 group-hover:w-2 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Experiences */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.16, ease: easing.elegant }}
          >
            <h4 className="font-display text-base md:text-lg text-white mb-4 md:mb-6 tracking-wide">Experiences</h4>
            <ul className="space-y-2.5 md:space-y-3">
              {experiences.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/45 hover:text-gold-400 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-gold-400/60 group-hover:w-2 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info with refined styling */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.24, ease: easing.elegant }}
          >
            <h4 className="font-display text-base md:text-lg text-white mb-4 md:mb-6 tracking-wide">Contact</h4>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-gold-400/70 mt-0.5 md:mt-1 flex-shrink-0" />
                <span className="text-white/45 text-sm leading-relaxed">
                  42 Golden Avenue, Manhattan<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-gold-400/70 flex-shrink-0" />
                <a href="tel:+12125550123" className="text-white/45 hover:text-gold-400 transition-colors text-sm">
                  +1 (212) 555-0123
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-gold-400/70 flex-shrink-0" />
                <a href="mailto:info@aurum.com" className="text-white/45 hover:text-gold-400 transition-colors text-sm">
                  info@aurum.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-3.5 h-3.5 text-gold-400/70 mt-0.5 md:mt-1 flex-shrink-0" />
                <span className="text-white/45 text-sm leading-relaxed">
                  Tue - Sun: 5PM - 11PM<br />
                  Monday: Closed
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Newsletter with refined styling */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.32, ease: easing.elegant }}
          className="glass-gold p-6 md:p-8 rounded-sm mb-12 md:mb-16"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-6">
            <div className="text-center md:text-left">
              <h4 className="font-display text-lg md:text-xl text-white mb-1.5">Join Our Newsletter</h4>
              <p className="text-white/45 text-sm">
                Subscribe for exclusive offers, new menus, and special event invitations.
              </p>
            </div>
            <form className="flex gap-2.5 md:gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 bg-dark-900/40 border border-gold-500/15 rounded-sm px-4 py-2.5 text-sm text-white placeholder-white/30 focus:border-gold-400/50 focus:outline-none transition-colors duration-300"
              />
              <motion.button
                type="submit"
                className="btn-primary whitespace-nowrap text-xs tracking-wider"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Bottom bar with refined styling */}
        <div className="border-t border-white/[0.04] pt-6 md:pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">
            <p className="text-white/25 text-xs">
              © {new Date().getFullYear()} Aurum Restaurant. All rights reserved.
            </p>
            <div className="flex items-center gap-5 md:gap-6 text-xs text-white/25">
              <a href="#" className="hover:text-gold-400/80 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-gold-400/80 transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-gold-400/80 transition-colors duration-300">Accessibility</a>
            </div>
          </div>
        </div>

        {/* Refined large decorative text */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
          <div className="text-[12vw] font-display font-bold text-dark-900/20 whitespace-nowrap text-center leading-none select-none">
            AURUM
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
