import { Check, X } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'
import ScrollReveal from '@/components/ScrollReveal'

interface Feature {
  text: string
  included: boolean
}

interface Plan {
  name: string
  price: string
  description: string
  features: Feature[]
  highlighted?: boolean
}

const plans: Plan[] = [
  {
    name: 'БАЗОВЫЙ',
    price: 'от 85 000',
    description: 'Идеально для стандартного жилого строительства',
    features: [
      { text: 'Проектирование и согласование', included: true },
      { text: 'Строительные работы', included: true },
      { text: 'Базовая отделка', included: true },
      { text: 'Инженерные системы', included: false },
      { text: 'Ландшафтный дизайн', included: false },
    ],
  },
  {
    name: 'СТАНДАРТ',
    price: 'от 125 000',
    description: 'Полный комплекс работ для комфортного проживания',
    highlighted: true,
    features: [
      { text: 'Всё из пакета Базовый', included: true },
      { text: 'Инженерные системы', included: true },
      { text: 'Продвинутая отделка', included: true },
      { text: 'Тёплые полы', included: true },
      { text: 'Ландшафтный дизайн', included: false },
    ],
  },
  {
    name: 'ПРЕМИУМ',
    price: 'от 195 000',
    description: 'Максимальный комфорт и премиальные материалы',
    features: [
      { text: 'Всё из пакета Стандарт', included: true },
      { text: 'Премиальные материалы', included: true },
      { text: 'Ландшафтный дизайн', included: true },
      { text: 'Бассейн и банный комплекс', included: true },
      { text: 'Умный дом', included: true },
    ],
  },
]

function PricingCard({ plan }: { plan: Plan }) {
  const handleChoose = () => {
    const el = document.getElementById('contacts')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div
      className={`relative bg-[#1a1a1a] rounded-lg p-8 md:p-10 lg:p-12 border transition-all duration-300 hover:-translate-y-1 ${
        plan.highlighted
          ? 'border-2 border-[#ff5500] shadow-[0_0_40px_rgba(255,85,0,0.15)]'
          : 'border-[#2a2a2a] hover:border-[#00f3ff] hover:shadow-[0_0_30px_rgba(0,243,255,0.1)]'
      }`}
    >
      {/* Recommended Badge */}
      {plan.highlighted && (
        <div className="absolute -top-0 left-1/2 -translate-x-1/2 bg-[#ff5500] text-white font-inter text-xs font-semibold tracking-[0.12em] uppercase px-5 py-1.5 rounded-b-lg">
          РЕКОМЕНДУЕМ
        </div>
      )}

      {/* Plan Name */}
      <h3
        className={`font-oswald text-[22px] font-semibold uppercase tracking-[0.04em] mt-4 ${
          plan.highlighted ? 'text-[#ff5500]' : 'text-white'
        }`}
      >
        {plan.name}
      </h3>

      {/* Price */}
      <div className="flex items-baseline gap-2 mt-4">
        <span className="font-oswald text-5xl font-bold text-white tracking-[0.02em]">
          {plan.price}
        </span>
        <span className="font-oswald text-2xl font-normal text-[#9a9a9a] tracking-[0.02em]">
          ₽/м²
        </span>
      </div>

      {/* Description */}
      <p className="font-inter text-sm text-[#9a9a9a] leading-relaxed mt-4 mb-8">
        {plan.description}
      </p>

      {/* Features */}
      <ul className="flex flex-col gap-3">
        {plan.features.map((feature) => (
          <li key={feature.text} className="flex items-center gap-3">
            {feature.included ? (
              <Check size={18} className="text-[#00f3ff] flex-shrink-0" />
            ) : (
              <X size={18} className="text-[#6a6a6a] flex-shrink-0" />
            )}
            <span
              className={`font-inter text-sm ${
                feature.included ? 'text-white' : 'text-[#6a6a6a]'
              }`}
            >
              {feature.text}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        onClick={handleChoose}
        className={`w-full mt-8 font-inter text-[15px] font-semibold tracking-[0.06em] uppercase py-4 rounded transition-all duration-300 hover:scale-[1.02] ${
          plan.highlighted
            ? 'bg-[#ff5500] text-white hover:bg-[#e64d00] hover:shadow-[0_0_24px_rgba(255,85,0,0.4)]'
            : 'border-2 border-[#00f3ff] text-[#00f3ff] hover:bg-[#00f3ff] hover:text-[#111111] hover:shadow-[0_0_20px_rgba(0,243,255,0.3)]'
        }`}
      >
        ВЫБРАТЬ
      </button>
    </div>
  )
}

export default function Pricing() {
  return (
    <section
      id="prices"
      className="bg-[#111111] py-20 md:py-[120px] px-6 lg:px-20 border-t border-[#2a2a2a]"
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          label="ТАРИФЫ"
          labelColor="orange"
          heading="НАШИ ЦЕНЫ"
          description="Прозрачное ценообразование без скрытых платежей. Выберите подходящий пакет услуг."
        />

        <ScrollReveal stagger={200}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
