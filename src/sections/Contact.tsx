import { useState } from 'react'
import { Phone, Mail, Clock, MapPin } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'
import ScrollReveal from '@/components/ScrollReveal'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section
      id="contacts"
      className="py-20 md:py-[120px] px-6 lg:px-20 border-t border-[#2a2a2a]"
      style={{ background: 'linear-gradient(180deg, #111111 0%, #0a0a0a 100%)' }}
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          label="СВЯЖИТЕСЬ С НАМИ"
          heading="КОНСУЛЬТАЦИЯ"
          description="Оставьте заявку — наш специалист свяжется с вами в течение 30 минут для обсуждения вашего проекта."
        />

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left: Form */}
          <ScrollReveal direction="left" className="flex-1 lg:flex-[0.55]">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <input
                type="text"
                name="name"
                placeholder="Ваше имя *"
                required
                value={formData.name}
                onChange={handleChange}
                className="bg-[#0d0d0d] border border-[#2a2a2a] rounded px-5 py-4 text-white font-inter text-base placeholder:text-[#6a6a6a] focus:border-[#00f3ff] focus:shadow-[0_0_12px_rgba(0,243,255,0.2)] focus:outline-none transition-all duration-300"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Телефон *"
                required
                value={formData.phone}
                onChange={handleChange}
                className="bg-[#0d0d0d] border border-[#2a2a2a] rounded px-5 py-4 text-white font-inter text-base placeholder:text-[#6a6a6a] focus:border-[#00f3ff] focus:shadow-[0_0_12px_rgba(0,243,255,0.2)] focus:outline-none transition-all duration-300"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="bg-[#0d0d0d] border border-[#2a2a2a] rounded px-5 py-4 text-white font-inter text-base placeholder:text-[#6a6a6a] focus:border-[#00f3ff] focus:shadow-[0_0_12px_rgba(0,243,255,0.2)] focus:outline-none transition-all duration-300"
              />
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="bg-[#0d0d0d] border border-[#2a2a2a] rounded px-5 py-4 text-white font-inter text-base focus:border-[#00f3ff] focus:shadow-[0_0_12px_rgba(0,243,255,0.2)] focus:outline-none transition-all duration-300 cursor-pointer"
              >
                <option value="">Тип объекта *</option>
                <option value="house">Жилой дом</option>
                <option value="apartment">Квартира</option>
                <option value="office">Офис</option>
                <option value="industrial">Промышленный объект</option>
                <option value="other">Другое</option>
              </select>
              <textarea
                name="message"
                placeholder="Расскажите о вашем проекте..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="bg-[#0d0d0d] border border-[#2a2a2a] rounded px-5 py-4 text-white font-inter text-base placeholder:text-[#6a6a6a] focus:border-[#00f3ff] focus:shadow-[0_0_12px_rgba(0,243,255,0.2)] focus:outline-none transition-all duration-300 resize-none"
              />

              {submitted && (
                <div className="bg-[#00f3ff]/10 border border-[#00f3ff] rounded px-5 py-4 text-[#00f3ff] font-inter text-sm">
                  Спасибо! Мы свяжемся с вами в ближайшее время.
                </div>
              )}

              <button
                type="submit"
                className="font-inter text-[15px] font-semibold tracking-[0.06em] uppercase bg-[#ff5500] text-white py-4.5 rounded hover:bg-[#e64d00] hover:shadow-[0_0_24px_rgba(255,85,0,0.4)] transition-all duration-300 hover:scale-[1.02] w-full"
              >
                ОТПРАВИТЬ ЗАЯВКУ
              </button>

              <p className="font-inter text-xs text-[#6a6a6a] text-center">
                Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
              </p>
            </form>
          </ScrollReveal>

          {/* Right: Map + Contact Info */}
          <ScrollReveal direction="right" className="flex-1 lg:flex-[0.45]">
            {/* Map Placeholder */}
            <div className="relative h-[240px] lg:h-[320px] bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg overflow-hidden">
              {/* Grid Pattern */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `
                    repeating-linear-gradient(0deg, transparent, transparent 39px, #2a2a2a 39px, #2a2a2a 40px),
                    repeating-linear-gradient(90deg, transparent, transparent 39px, #2a2a2a 39px, #2a2a2a 40px)
                  `,
                }}
              />
              {/* Center Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <MapPin size={48} className="text-[#2a2a2a] mb-3" />
                <span className="font-inter text-xs font-semibold tracking-[0.12em] uppercase text-[#6a6a6a]">
                  КАРТА
                </span>
              </div>
            </div>
            <p className="font-inter text-sm text-[#9a9a9a] text-center mt-3">
              г. Москва, ул. Строительная, 15
            </p>

            {/* Contact Info */}
            <div className="mt-10 flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <Phone size={20} className="text-[#00f3ff] flex-shrink-0" />
                <span className="font-inter text-base text-white hover:text-[#00f3ff] transition-colors duration-300 cursor-default">
                  +7 (495) 123-45-67
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Mail size={20} className="text-[#00f3ff] flex-shrink-0" />
                <span className="font-inter text-base text-white hover:text-[#00f3ff] transition-colors duration-300 cursor-default">
                  info@stroypro.ru
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Clock size={20} className="text-[#00f3ff] flex-shrink-0" />
                <span className="font-inter text-base text-white">
                  Пн–Пт: 9:00–19:00, Сб: 10:00–16:00
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
