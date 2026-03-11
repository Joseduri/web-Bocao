import { Star, Quote } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const testimonials = [
  {
    name: 'María García',
    role: 'Celebración de cumpleaños',
    quote: 'Reservamos el privado para mi cumpleaños y fue una noche mágica. El servicio impecable, los cócteles espectaculares y el ambiente inmejorable. Sin duda, repetimos.',
    rating: 5,
  },
  {
    name: 'Carlos Mendoza',
    role: 'Cliente habitual',
    quote: 'Bocao es mi sitio de referencia en Sevilla. La música siempre está on point, la barra tiene opciones para todos los gustos y el equipo te hace sentir como en casa.',
    rating: 5,
  },
  {
    name: 'Laura & Andrés',
    role: 'Aniversario',
    quote: 'Celebramos nuestro aniversario aquí y todo fue perfecto. La decoración del reservado, el servicio personalizado... superó todas nuestras expectativas.',
    rating: 5,
  },
]

export default function Testimonials() {
  const [ref, isVisible] = useScrollAnimation(0.1)

  return (
    <section id="opiniones" className="py-24 md:py-32 bg-bg-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            Opiniones
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Lo Que Dicen <span className="text-gold">Nuestros Invitados</span>
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto" />
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={t.name}
              className={`relative p-8 border border-text-muted/10 bg-bg-card gold-border-glow transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <Quote className="text-gold/20 absolute top-6 right-6" size={40} strokeWidth={1} />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="text-gold fill-gold" size={14} />
                ))}
              </div>

              <p className="text-text-secondary text-sm leading-relaxed mb-8 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="border-t border-text-muted/10 pt-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-bg-dark font-bold text-sm mb-3">
                  {t.name.charAt(0)}
                </div>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-text-muted text-xs mt-1">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
