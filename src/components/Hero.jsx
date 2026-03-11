import heroImg from '../assets/hero.png'

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Interior de Bocao"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/70 via-bg-dark/50 to-bg-dark" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <p className="text-gold text-sm font-semibold tracking-[0.3em] uppercase mb-6">
            Sevilla · Bar Club
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-8">
            Tu Noche Perfecta
            <br />
            <span className="gold-shimmer">Empieza Aquí</span>
          </h1>
          <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Ambiente selecto, cócteles de autor y la mejor música de Sevilla.
            Una experiencia que trasciende lo ordinario.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#reservas"
              className="group relative px-10 py-4 bg-gold text-bg-dark font-semibold text-sm tracking-widest uppercase overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,169,110,0.3)] hover:scale-105"
            >
              <span className="relative z-10">Reserva una mesa</span>
              <div className="absolute inset-0 bg-gold-light transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </a>
            <a
              href="#experiencia"
              className="px-10 py-4 border border-text-muted text-text-secondary text-sm tracking-widest uppercase hover:border-gold hover:text-gold transition-all duration-300"
            >
              Descubrir más
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gold/50 to-gold" />
      </div>
    </section>
  )
}
