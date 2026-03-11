import { Wine, Music, Armchair, Sparkles } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const features = [
  {
    icon: Wine,
    title: 'Cócteles de Autor',
    description: 'Creaciones artesanales con ingredientes premium seleccionados por nuestros bartenders expertos.',
  },
  {
    icon: Music,
    title: 'Música Selecta',
    description: 'DJs residentes y sesiones en vivo cada fin de semana. Sonido envolvente que marca el ritmo de tu noche.',
  },
  {
    icon: Armchair,
    title: 'Reservados Privados',
    description: 'Espacios exclusivos para celebraciones y veladas íntimas con servicio personalizado.',
  },
  {
    icon: Sparkles,
    title: 'Ambiente Premium',
    description: 'Diseño de interiores cuidado al detalle. Cada rincón pensado para crear una atmósfera única.',
  },
]

export default function Features() {
  const [ref, isVisible] = useScrollAnimation(0.1)

  return (
    <section id="experiencia" className="py-24 md:py-32 bg-bg-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            La Experiencia
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Por Qué <span className="text-gold">Bocao</span>
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto" />
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className={`group p-8 border border-text-muted/10 bg-bg-card hover:bg-bg-card-hover gold-border-glow transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="w-12 h-12 flex items-center justify-center mb-6 border border-gold/30 group-hover:border-gold group-hover:bg-gold/5 transition-all duration-300">
                  <Icon className="text-gold" size={24} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3 group-hover:text-gold transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
