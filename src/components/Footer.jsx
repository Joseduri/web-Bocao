import { Instagram, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="pt-16 pb-8 bg-bg-dark border-t border-text-muted/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <a href="#inicio" className="font-serif text-3xl font-bold text-gold tracking-wider">
              BOCAO
            </a>
            <p className="text-text-muted text-sm mt-4 leading-relaxed max-w-xs">
              El bar club de referencia en Sevilla. Cócteles de autor, música selecta
              y un ambiente que no olvidarás.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com/bocaosevilla"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-text-muted/20 text-text-muted hover:border-gold hover:text-gold transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-text-muted/20 text-text-muted hover:border-gold hover:text-gold transition-all duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.3em] uppercase text-text-muted mb-6">
              Navegación
            </h4>
            <ul className="space-y-3">
              {['Inicio', 'Experiencia', 'Reservas', 'Opiniones', 'Contacto'].map(item => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-text-secondary text-sm hover:text-gold transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.3em] uppercase text-text-muted mb-6">
              Información
            </h4>
            <ul className="space-y-3 text-text-secondary text-sm">
              <li>Calle Betis, Sevilla</li>
              <li>Jue — Sáb: 23:00 — 06:00</li>
              <li>Dom: 22:00 — 04:00</li>
              <li>+34 600 000 000</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-text-muted/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs tracking-wider">
            © {new Date().getFullYear()} BOCAO. Todos los derechos reservados.
          </p>
          <p className="text-text-muted/40 text-xs italic">
            #Daleunbocao
          </p>
        </div>
      </div>
    </footer>
  )
}
