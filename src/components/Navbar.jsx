import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Reservas', href: '#reservas' },
  { label: 'Opiniones', href: '#opiniones' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-bg-dark/95 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#inicio" className="font-serif text-2xl font-bold tracking-wider text-gold hover:text-gold-light transition-colors">
            BOCAO
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium tracking-widest uppercase text-text-secondary hover:text-gold transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reservas"
              className="ml-4 px-6 py-2.5 border border-gold text-gold text-sm font-semibold tracking-wider uppercase hover:bg-gold hover:text-bg-dark transition-all duration-300"
            >
              Reservar
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-gold p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-500 overflow-hidden ${
        mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-bg-dark/98 backdrop-blur-md border-t border-gold/10 px-6 py-6 space-y-4">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium tracking-widest uppercase text-text-secondary hover:text-gold transition-colors py-2"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservas"
            onClick={() => setMobileOpen(false)}
            className="block text-center mt-4 px-6 py-3 border border-gold text-gold text-sm font-semibold tracking-wider uppercase hover:bg-gold hover:text-bg-dark transition-all"
          >
            Reservar
          </a>
        </div>
      </div>
    </nav>
  )
}
