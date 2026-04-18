const stats = [
  { number: '17+', label: 'Лет опыта' },
  { number: '340+', label: 'Построенных объектов' },
  { number: '50+', label: 'Специалистов' },
  { number: '10', label: 'Лет гарантии' },
]

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden"
      style={{ minHeight: '700px' }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 max-w-[900px] mx-auto px-6 text-center pt-[72px]">
        {/* Label */}
        <div
          className="font-inter text-xs font-semibold tracking-[0.12em] uppercase text-[#00f3ff] mb-5 neon-glow-blue"
          style={{
            animation: 'heroFadeIn 600ms 400ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
            opacity: 0,
          }}
        >
          СТРОИТЕЛЬНАЯ КОМПАНИЯ
        </div>

        {/* Headline */}
        <h1
          className="font-oswald text-white uppercase tracking-[0.08em] font-bold"
          style={{
            fontSize: 'clamp(40px, 6vw, 72px)',
            lineHeight: 1.05,
            textShadow: '0 0 40px rgba(0, 243, 255, 0.3)',
            animation: 'heroFadeInUp 700ms 550ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
            opacity: 0,
          }}
        >
          СТРОИМ БУДУЩЕЕ
        </h1>

        {/* Sub-headline */}
        <p
          className="font-inter text-[#9a9a9a] text-lg leading-relaxed mt-4 max-w-[640px] mx-auto"
          style={{
            animation: 'heroFadeIn 600ms 700ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
            opacity: 0,
          }}
        >
          Качественное строительство жилых, коммерческих и промышленных объектов под ключ с гарантией до 10 лет.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-wrap items-center justify-center gap-4 mt-10"
          style={{
            animation: 'heroFadeIn 500ms 900ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
            opacity: 0,
          }}
        >
          <button
            onClick={() => handleScrollTo('contacts')}
            className="font-inter text-[15px] font-semibold tracking-[0.06em] uppercase bg-[#ff5500] text-white px-9 py-4 rounded hover:bg-[#e64d00] hover:shadow-[0_0_24px_rgba(255,85,0,0.4)] transition-all duration-300 hover:scale-[1.02]"
          >
            РАССЧИТАТЬ СТОИМОСТЬ
          </button>
          <button
            onClick={() => handleScrollTo('work')}
            className="font-inter text-[15px] font-semibold tracking-[0.06em] uppercase border-2 border-[#00f3ff] text-[#00f3ff] px-8 py-4 rounded hover:bg-[#00f3ff] hover:text-[#111111] hover:shadow-[0_0_20px_rgba(0,243,255,0.3)] transition-all duration-300 hover:scale-[1.02]"
          >
            НАШИ РАБОТЫ
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div
        className="relative z-10 w-full max-w-[1280px] mx-auto px-6 mt-auto pb-8"
        style={{
          animation: 'heroFadeIn 500ms 1100ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
          opacity: 0,
        }}
      >
        <div className="border-t border-white/10 pt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="text-center"
                style={{
                  animation: `heroFadeIn 500ms ${1100 + i * 100}ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`,
                  opacity: 0,
                }}
              >
                <div className="font-oswald text-[32px] font-bold text-[#ff5500] leading-none">
                  {stat.number}
                </div>
                <div className="font-inter text-sm text-[#9a9a9a] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heroFadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes heroFadeInUp {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
