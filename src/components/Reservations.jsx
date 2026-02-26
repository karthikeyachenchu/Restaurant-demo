import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, Clock, Users, Phone, Mail, MapPin } from 'lucide-react'

const Reservations = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    occasion: '',
    requests: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 1500)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const timeSlots = [
    '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
    '20:00', '20:30', '21:00', '21:30', '22:00'
  ]

  const occasions = [
    'Birthday', 'Anniversary', 'Business Dinner', 'Date Night',
    'Special Celebration', 'Other'
  ]

  return (
    <section id="reservations" className="relative py-32 bg-dark-900/50 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
        
        {/* Decorative circles */}
        <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-gold-500/10" />
        <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-gold-500/10" />
      </div>

      <div ref={ref} className="container-width relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="divider-left" />
              <span className="text-gold-400 tracking-[0.3em] uppercase text-sm">Reservations</span>
            </div>
            
            <h2 className="heading-lg text-white mb-6">
              Reserve Your <span className="gold-text">Table</span>
            </h2>
            
            <p className="body-md text-white/60 mb-8">
              Secure your place at Aurum for an unforgettable dining experience. 
              Our team is ready to accommodate your preferences and ensure every 
              detail is perfect for your visit.
            </p>

            {/* Info cards */}
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-white mb-1">Location</h4>
                  <p className="text-white/50">42 Golden Avenue, Manhattan</p>
                  <p className="text-white/50">New York, NY 10001</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-white mb-1">Hours</h4>
                  <p className="text-white/50">Tuesday - Sunday: 5:00 PM - 11:00 PM</p>
                  <p className="text-white/50">Monday: Closed</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-white mb-1">Contact</h4>
                  <p className="text-white/50">+1 (212) 555-0123</p>
                  <p className="text-white/50">reservations@aurum.com</p>
                </div>
              </div>
            </div>

            {/* Dress code note */}
            <div className="glass-gold p-6 rounded-sm">
              <h4 className="font-display text-gold-400 mb-2">Dress Code</h4>
              <p className="text-white/50 text-sm">
                Smart casual to formal attire is appreciated. Gentlemen are encouraged 
                to wear collared shirts. Sportswear and casual shorts are not permitted.
              </p>
            </div>
          </motion.div>

          {/* Right side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="glass-gold p-8 rounded-sm">
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm text-white/60 mb-2 tracking-wider uppercase">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-dark-900/50 border border-gold-500/20 rounded-sm px-4 py-3 text-white placeholder-white/30 focus:border-gold-400 focus:outline-none transition-colors"
                      placeholder="John Smith"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm text-white/60 mb-2 tracking-wider uppercase">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-dark-900/50 border border-gold-500/20 rounded-sm px-4 py-3 text-white placeholder-white/30 focus:border-gold-400 focus:outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm text-white/60 mb-2 tracking-wider uppercase">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full bg-dark-900/50 border border-gold-500/20 rounded-sm px-4 py-3 text-white placeholder-white/30 focus:border-gold-400 focus:outline-none transition-colors"
                      placeholder="+1 (212) 555-0123"
                    />
                  </div>

                  {/* Guests */}
                  <div>
                    <label className="block text-sm text-white/60 mb-2 tracking-wider uppercase">
                      Number of Guests *
                    </label>
                    <div className="relative">
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        required
                        className="w-full bg-dark-900/50 border border-gold-500/20 rounded-sm px-4 py-3 text-white appearance-none focus:border-gold-400 focus:outline-none transition-colors"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                        <option value="10+">10+ Guests</option>
                      </select>
                      <Users className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Date */}
                  <div>
                    <label className="block text-sm text-white/60 mb-2 tracking-wider uppercase">
                      Date *
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full bg-dark-900/50 border border-gold-500/20 rounded-sm px-4 py-3 text-white focus:border-gold-400 focus:outline-none transition-colors"
                      />
                      <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Time */}
                  <div>
                    <label className="block text-sm text-white/60 mb-2 tracking-wider uppercase">
                      Time *
                    </label>
                    <div className="relative">
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full bg-dark-900/50 border border-gold-500/20 rounded-sm px-4 py-3 text-white appearance-none focus:border-gold-400 focus:outline-none transition-colors"
                      >
                        <option value="">Select time</option>
                        {timeSlots.map(time => (
                          <option key={time} value={time}>{time}</option>
                        ))}
                      </select>
                      <Clock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Occasion */}
                <div className="mb-6">
                  <label className="block text-sm text-white/60 mb-2 tracking-wider uppercase">
                    Special Occasion
                  </label>
                  <select
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                    className="w-full bg-dark-900/50 border border-gold-500/20 rounded-sm px-4 py-3 text-white appearance-none focus:border-gold-400 focus:outline-none transition-colors"
                  >
                    <option value="">Select occasion (optional)</option>
                    {occasions.map(occasion => (
                      <option key={occasion} value={occasion}>{occasion}</option>
                    ))}
                  </select>
                </div>

                {/* Special Requests */}
                <div className="mb-8">
                  <label className="block text-sm text-white/60 mb-2 tracking-wider uppercase">
                    Special Requests
                  </label>
                  <textarea
                    name="requests"
                    value={formData.requests}
                    onChange={handleChange}
                    rows={4}
                    className="w-full bg-dark-900/50 border border-gold-500/20 rounded-sm px-4 py-3 text-white placeholder-white/30 focus:border-gold-400 focus:outline-none transition-colors resize-none"
                    placeholder="Dietary restrictions, seating preferences, special arrangements..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-dark-950 border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Confirm Reservation'
                  )}
                </button>

                <p className="text-center text-white/40 text-xs mt-4">
                  By making a reservation, you agree to our cancellation policy.
                  Please arrive 10 minutes before your scheduled time.
                </p>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-gold p-12 rounded-sm text-center"
              >
                <div className="w-20 h-20 rounded-full border-2 border-gold-400 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl text-white mb-4">Reservation Confirmed!</h3>
                <p className="text-white/60 mb-6">
                  Thank you for choosing Aurum. A confirmation email has been sent to 
                  <span className="text-gold-400"> {formData.email}</span>
                </p>
                <div className="glass p-6 rounded-sm text-left mb-6">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-white/40">Date</p>
                      <p className="text-white">{formData.date}</p>
                    </div>
                    <div>
                      <p className="text-white/40">Time</p>
                      <p className="text-white">{formData.time}</p>
                    </div>
                    <div>
                      <p className="text-white/40">Guests</p>
                      <p className="text-white">{formData.guests}</p>
                    </div>
                    <div>
                      <p className="text-white/40">Name</p>
                      <p className="text-white">{formData.name}</p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsSubmitted(false)
                    setFormData({
                      name: '', email: '', phone: '', date: '', time: '',
                      guests: '2', occasion: '', requests: ''
                    })
                  }}
                  className="btn-secondary"
                >
                  Make Another Reservation
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Reservations
