import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const handleNavClick = (href: string) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#2a2a2a]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-20 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="font-oswald text-xl font-bold tracking-[0.1em] text-white select-none">
              СТР<span className="text-[#00f3ff]">О</span>ЙПР<span className="text-[#00f3ff]">О</span>
            </div>
            <p className="font-inter text-sm text-[#9a9a9a] leading-relaxed mt-4 max-w-[280px]">
              Строительная компания полного цикла. Строим дома, офисы, промышленные объекты с 2008 года.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-inter text-xs font-semibold tracking-[0.12em] uppercase text-white mb-5">
              НАВИГАЦИЯ
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: 'Главная', href: '#hero' },
                { label: 'Наши работы', href: '#work' },
                { label: 'Цены', href: '#prices' },
                { label: 'Контакты', href: '#contacts' },
              ].map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="font-inter text-sm text-[#9a9a9a] hover:text-[#00f3ff] transition-colors duration-300 text-left"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-inter text-xs font-semibold tracking-[0.12em] uppercase text-white mb-5">
              КОНТАКТЫ
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-[#00f3ff] flex-shrink-0" />
                <span className="font-inter text-sm text-[#9a9a9a]">+7 (495) 123-45-67</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-[#00f3ff] flex-shrink-0" />
                <span className="font-inter text-sm text-[#9a9a9a]">info@stroypro.ru</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-[#00f3ff] flex-shrink-0" />
                <span className="font-inter text-sm text-[#9a9a9a]">г. Москва, ул. Строительная, 15</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-inter text-xs font-semibold tracking-[0.12em] uppercase text-white mb-5">
              МЫ В СОЦСЕТЯХ
            </h4>
            <div className="flex gap-3">
              {['VK', 'TG', 'WA'].map((name) => (
                <div
                  key={name}
                  className="w-10 h-10 rounded-full border border-[#2a2a2a] flex items-center justify-center text-[#9a9a9a] text-xs font-semibold cursor-default hover:border-[#00f3ff] hover:text-[#00f3ff] hover:shadow-[0_0_12px_rgba(0,243,255,0.2)] transition-all duration-300"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-[#2a2a2a] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-inter text-xs text-[#6a6a6a]">
            &copy; 2025 СТРОЙПРО. Все права защищены.
          </span>
          <span className="font-inter text-xs text-[#6a6a6a] hover:text-[#00f3ff] transition-colors duration-300 cursor-default">
            Политика конфиденциальности
          </span>
        </div>
      </div>
    </footer>
  )
}
