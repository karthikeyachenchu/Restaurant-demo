import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

// Professional easing curves
const easing = {
  smooth: [0.25, 0.1, 0.25, 1],
  elegant: [0.6, 0.05, 0.01, 0.9],
}

const categories = [
  { id: 'starters', name: 'Starters' },
  { id: 'mains', name: 'Main Course' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'wines', name: 'Fine Wines' },
]

const menuItems = {
  starters: [
    {
      name: 'Truffle Burrata',
      description: 'Creamy burrata with black truffle shavings, aged balsamic, and microgreens',
      price: '$42',
      tag: 'Signature',
    },
    {
      name: 'Foie Gras Terrine',
      description: 'House-cured foie gras with fig compote and brioche toast',
      price: '$58',
      tag: 'Chef\'s Choice',
    },
    {
      name: 'Oysters Rockefeller',
      description: 'Half dozen oysters with spinach, Pernod, and hollandaise',
      price: '$48',
      tag: null,
    },
    {
      name: 'Wagyu Carpaccio',
      description: 'A5 Wagyu beef with white truffle oil, parmesan, and arugula',
      price: '$65',
      tag: 'Premium',
    },
    {
      name: 'Lobster Bisque',
      description: 'Rich Maine lobster soup with cognac cream and chive oil',
      price: '$38',
      tag: null,
    },
  ],
  mains: [
    {
      name: 'Chateaubriand',
      description: 'Prime beef tenderloin with béarnaise, pommes château, and seasonal vegetables',
      price: '$145',
      tag: 'Signature',
    },
    {
      name: 'Dover Sole Meunière',
      description: 'Whole Dover sole with brown butter, lemon, and capers',
      price: '$125',
      tag: null,
    },
    {
      name: 'Rack of Lamb',
      description: 'Colorado lamb with herb crust, mint jus, and potato gratin',
      price: '$98',
      tag: null,
    },
    {
      name: 'Duck à l\'Orange',
      description: 'Roasted duck breast with Grand Marnier glaze and root vegetables',
      price: '$85',
      tag: 'Classic',
    },
    {
      name: 'Truffle Risotto',
      description: 'Carnaroli rice with black truffle, parmesan, and truffle butter',
      price: '$75',
      tag: 'Vegetarian',
    },
  ],
  desserts: [
    {
      name: 'Chocolate Soufflé',
      description: 'Valrhona chocolate soufflé with vanilla crème anglaise',
      price: '$28',
      tag: 'Signature',
    },
    {
      name: 'Crème Brûlée',
      description: 'Madagascar vanilla custard with caramelized sugar',
      price: '$22',
      tag: 'Classic',
    },
    {
      name: 'Tarte Tatin',
      description: 'Caramelized apple tart with crème fraîche and calvados',
      price: '$26',
      tag: null,
    },
    {
      name: 'Cheese Selection',
      description: 'Five artisanal cheeses with honeycomb and seasonal fruits',
      price: '$45',
      tag: null,
    },
  ],
  wines: [
    {
      name: 'Château Margaux 2015',
      description: 'Premier Grand Cru Classé, Margaux, Bordeaux',
      price: '$850',
      tag: 'Rare',
    },
    {
      name: 'Dom Pérignon 2012',
      description: 'Vintage Champagne, Épernay, France',
      price: '$350',
      tag: null,
    },
    {
      name: 'Opus One 2019',
      description: 'Napa Valley Cabernet Sauvignon blend',
      price: '$450',
      tag: null,
    },
    {
      name: 'Sassicaia 2018',
      description: 'Bolgheri Superiore, Tuscany',
      price: '$380',
      tag: null,
    },
  ],
}

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('starters')
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="menu" className="relative py-24 md:py-32 bg-dark-900/40">
      {/* Refined background pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(212, 160, 18, 0.025) 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }} />
        {/* Subtle ambient glow */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(212, 160, 18, 0.03) 0%, transparent 50%)',
          }}
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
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
            <span className="text-gold-400/80 tracking-[0.25em] md:tracking-[0.3em] uppercase text-xs md:text-sm font-light">Culinary Art</span>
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
              Menu
              <motion.div
                className="absolute inset-0 blur-3xl bg-gradient-to-r from-transparent via-gold-500/15 to-transparent -z-10"
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </motion.h2>
        </div>

        {/* Category Tabs with refined styling */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3, ease: easing.elegant }}
          className="flex flex-wrap justify-center gap-1 md:gap-2 mb-10 md:mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`relative px-4 md:px-6 py-2.5 md:py-3 text-[11px] md:text-sm tracking-[0.1em] md:tracking-widest uppercase transition-all duration-300 group ${activeCategory === category.id
                ? 'text-gold-400'
                : 'text-white/45 hover:text-white/70'
                }`}
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35 + index * 0.08, ease: easing.elegant }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {category.name}
              {activeCategory === category.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-2 right-2 h-px bg-gradient-to-r from-transparent via-gold-400/80 to-transparent"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              {/* Refined hover glow */}
              <motion.div
                className="absolute inset-0 -m-1 rounded-md bg-gold-500/[0.03] -z-10"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
              />
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Items with refined cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: easing.elegant }}
            className="grid md:grid-cols-2 gap-x-8 md:gap-x-12 lg:gap-x-16 gap-y-4 md:gap-y-6 max-w-5xl mx-auto"
          >
            {menuItems[activeCategory].map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.08, ease: easing.elegant }}
                className="group relative p-5 md:p-6 glass rounded-sm hover:border-gold-500/30 transition-all duration-300 cursor-default"
              >
                <div className="flex justify-between items-start mb-2.5">
                  <div className="flex-1 pr-4">
                    <h3 className="font-display text-lg md:text-xl text-white group-hover:text-gold-400/90 transition-colors duration-300">
                      {item.name}
                    </h3>
                    {item.tag && (
                      <span className="inline-block mt-1.5 px-2 py-0.5 text-[10px] tracking-wider uppercase bg-gold-500/[0.08] text-gold-400/80 border border-gold-500/25 rounded-sm">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <span className="font-display text-lg md:text-xl gold-text whitespace-nowrap">{item.price}</span>
                </div>
                <p className="text-white/40 text-sm leading-relaxed">{item.description}</p>

                {/* Refined decorative line */}
                <div className="absolute bottom-0 left-5 right-5 md:left-6 md:right-6 h-px bg-gradient-to-r from-transparent via-gold-500/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View Full Menu Button with refined styling */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.55, ease: easing.elegant }}
          className="text-center mt-10 md:mt-12"
        >
          <motion.button
            className="btn-secondary text-xs tracking-wider"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            View Full Menu
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Menu
