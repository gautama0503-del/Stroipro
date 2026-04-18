import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'ГЛАВНАЯ', href: '#hero' },
  { label: 'НАШИ РАБОТЫ', href: '#work' },
  { label: 'ЦЕНЫ', href: '#prices' },
  { label: 'КОНТАКТЫ', href: '#contacts' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80)

      const sections = ['hero', 'work', 'prices', 'contacts']
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 120) {
            setActiveSection(id)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] h-[72px] transition-all duration-300 ease-out ${
          scrolled
            ? 'bg-[rgba(17,17,17,0.95)] backdrop-blur-[12px] border-b border-[#2a2a2a]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto h-full flex items-center justify-between px-6 lg:px-20">
          {/* Logo */}
          <div className="font-oswald text-xl font-bold tracking-[0.1em] text-white select-none">
            СТР<span className="text-[#00f3ff]">О</span>ЙПР<span className="text-[#00f3ff]">О</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`font-inter text-sm font-medium tracking-[0.08em] uppercase transition-colors duration-300 relative pb-1 ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-[#00f3ff]'
                    : 'text-white hover:text-[#00f3ff]'
                }`}
              >
                {link.label}
                {activeSection === link.href.replace('#', '') && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00f3ff]" />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <button
            onClick={() => handleNavClick('#contacts')}
            className="hidden md:block font-inter text-sm font-semibold tracking-[0.06em] uppercase border-2 border-[#00f3ff] text-[#00f3ff] px-6 py-3 rounded hover:bg-[#00f3ff] hover:text-[#111111] hover:shadow-[0_0_20px_rgba(0,243,255,0.3)] transition-all duration-300"
          >
            ПОЛУЧИТЬ КОНСУЛЬТАЦИЮ
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden text-white p-2"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[1001] bg-[#111111] flex flex-col items-center justify-center transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-5 right-5 text-white p-2"
          aria-label="Close menu"
        >
          <X size={28} />
        </button>
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-oswald text-2xl font-semibold tracking-[0.06em] uppercase text-white hover:text-[#00f3ff] transition-colors duration-300"
            >
              {link.label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => handleNavClick('#contacts')}
          className="mt-10 font-inter text-sm font-semibold tracking-[0.06em] uppercase border-2 border-[#00f3ff] text-[#00f3ff] px-8 py-4 rounded hover:bg-[#00f3ff] hover:text-[#111111] transition-all duration-300"
        >
          ПОЛУЧИТЬ КОНСУЛЬТАЦИЮ
        </button>
      </div>
    </>
  )
}
