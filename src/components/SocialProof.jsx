import { useScrollAnimation } from '../hooks/useScrollAnimation'

const brands = [
  'Hendrick\'s', 'Moët & Chandon', 'Macallan', 'Tanqueray', 'Veuve Clicquot', 'Don Julio'
]

export default function SocialProof() {
  const [ref, isVisible] = useScrollAnimation(0.1)

  return (
    <section className="py-16 bg-bg-darker border-y border-text-muted/5" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p className={`text-center text-text-muted text-xs tracking-[0.3em] uppercase mb-10 transition-all duration-700 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          Trabajamos con las mejores marcas
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {brands.map((brand, index) => (
            <span
              key={brand}
              className={`text-text-muted/30 font-serif text-lg md:text-xl italic hover:text-gold/60 transition-all duration-500 cursor-default ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
