import { useState } from 'react'
import { Send, MapPin, Phone, Clock } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Contact() {
  const [ref, isVisible] = useScrollAnimation(0.1)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('¡Gracias por tu mensaje! Te contactaremos pronto.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contacto" className="py-24 md:py-32 bg-bg-darker">
      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase mb-4">Contacto</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            ¿Listo Para Una Noche <span className="text-gold">Inolvidable</span>?
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto" />
        </div>

        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="space-y-10">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-6">Visítanos</h3>
              <p className="text-text-secondary leading-relaxed mb-8">
                Ven a conocernos y descubre por qué Bocao es el lugar de referencia para las mejores noches de Sevilla.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-gold shrink-0 mt-1" size={20} strokeWidth={1.5} />
                <div>
                  <p className="font-semibold text-sm mb-1">Ubicación</p>
                  <p className="text-text-secondary text-sm">Calle Betis, Sevilla</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-gold shrink-0 mt-1" size={20} strokeWidth={1.5} />
                <div>
                  <p className="font-semibold text-sm mb-1">Reservas</p>
                  <p className="text-text-secondary text-sm">+34 600 000 000</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-gold shrink-0 mt-1" size={20} strokeWidth={1.5} />
                <div>
                  <p className="font-semibold text-sm mb-1">Horario</p>
                  <p className="text-text-secondary text-sm">Jueves a Sábado: 23:00 — 06:00</p>
                  <p className="text-text-secondary text-sm">Domingo: 22:00 — 04:00</p>
                </div>
              </div>
            </div>
            <a href="#reservas" className="inline-block px-10 py-4 bg-gold text-bg-dark font-semibold text-sm tracking-widest uppercase hover:shadow-[0_0_30px_rgba(201,169,110,0.3)] hover:bg-gold-light transition-all duration-300">
              Reserva una mesa
            </a>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold tracking-widest uppercase text-text-muted mb-2">Nombre</label>
              <input id="contact-name" type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-0 py-3 bg-transparent border-b border-text-muted/20 text-text-primary focus:border-gold focus:outline-none transition-colors duration-300 placeholder:text-text-muted/30"
                placeholder="Tu nombre" />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold tracking-widest uppercase text-text-muted mb-2">Email</label>
              <input id="contact-email" type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-0 py-3 bg-transparent border-b border-text-muted/20 text-text-primary focus:border-gold focus:outline-none transition-colors duration-300 placeholder:text-text-muted/30"
                placeholder="tu@email.com" />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold tracking-widest uppercase text-text-muted mb-2">Mensaje</label>
              <textarea id="contact-message" rows="4" required value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-0 py-3 bg-transparent border-b border-text-muted/20 text-text-primary focus:border-gold focus:outline-none transition-colors duration-300 resize-none placeholder:text-text-muted/30"
                placeholder="Cuéntanos qué tienes en mente..." />
            </div>
            <button type="submit" className="group flex items-center gap-3 px-10 py-4 border border-gold text-gold font-semibold text-sm tracking-widest uppercase hover:bg-gold hover:text-bg-dark transition-all duration-300">
              Enviar Mensaje
              <Send size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
