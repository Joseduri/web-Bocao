import { Check, Crown, Users } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const plans = [
  {
    icon: Users,
    name: 'Mesa',
    price: '20',
    badge: null,
    description: 'Reserva tu mesa y disfruta de la noche con estilo.',
    features: [
      'Mesa reservada a tu nombre',
      'Acceso prioritario sin colas',
      'Importe descontado del ticket',
      'Carta de cócteles completa',
    ],
    cta: 'Reservar Mesa',
    highlighted: false,
  },
  {
    icon: Crown,
    name: 'Reservado Privado',
    price: '50',
    badge: 'Exclusivo',
    description: 'Un espacio privado para celebraciones y veladas VIP.',
    features: [
      'Espacio privado exclusivo',
      'Servicio de camarero personal',
      'Importe descontado del ticket',
      'Carta premium y botellas',
      'Decoración personalizada',
      'Sonido y ambiente a medida',
    ],
    cta: 'Reservar Privado',
    highlighted: true,
  },
]

export default function Pricing() {
  const [ref, isVisible] = useScrollAnimation(0.1)

  return (
    <section id="reservas" className="py-24 md:py-32 bg-bg-darker">
      <div className="max-w-5xl mx-auto px-6 lg:px-8" ref={ref}>
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase mb-4">Reservas</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Tu Espacio Te <span className="text-gold">Espera</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            El importe de la reserva se descuenta íntegramente del ticket de consumición. Sin sorpresas, solo buenas noches.
          </p>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {plans.map((plan, index) => {
            const Icon = plan.icon
            return (
              <div
                key={plan.name}
                className={`relative p-8 md:p-10 border transition-all duration-700 ${
                  plan.highlighted ? 'border-gold bg-gradient-to-b from-bg-card to-bg-dark' : 'border-text-muted/10 bg-bg-card'
                } gold-border-glow ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold text-bg-dark text-xs font-bold tracking-widest uppercase">
                    {plan.badge}
                  </div>
                )}
                <div className="flex items-center gap-3 mb-6">
                  <Icon className="text-gold" size={28} strokeWidth={1.5} />
                  <h3 className="font-serif text-2xl font-bold">{plan.name}</h3>
                </div>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="font-serif text-5xl font-bold text-gold">{plan.price}</span>
                  <span className="text-text-secondary text-lg">€</span>
                  <span className="text-text-muted text-sm ml-2">/ reserva</span>
                </div>
                <p className="text-text-secondary text-sm mb-8 leading-relaxed">{plan.description}</p>
                <ul className="space-y-3 mb-10">
                  {plan.features.map(feature => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check className="text-gold shrink-0 mt-0.5" size={16} strokeWidth={2} />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contacto"
                  className={`block text-center py-4 font-semibold text-sm tracking-widest uppercase transition-all duration-300 ${
                    plan.highlighted
                      ? 'bg-gold text-bg-dark hover:shadow-[0_0_30px_rgba(201,169,110,0.3)] hover:bg-gold-light'
                      : 'border border-gold text-gold hover:bg-gold hover:text-bg-dark'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
