import ScrollReveal from './ScrollReveal'

interface SectionHeaderProps {
  label: string
  labelColor?: 'blue' | 'orange'
  heading: string
  description?: string
}

export default function SectionHeader({
  label,
  labelColor = 'blue',
  heading,
  description,
}: SectionHeaderProps) {
  const labelColorClass = labelColor === 'blue' ? 'text-[#00f3ff]' : 'text-[#ff5500]'
  const gradientClass = labelColor === 'blue' ? 'gradient-neon' : 'gradient-neon-reverse'

  return (
    <ScrollReveal>
      <div className="mb-12">
        <span
          className={`font-inter text-xs font-semibold tracking-[0.12em] uppercase ${labelColorClass} neon-glow-${labelColor}`}
        >
          {label}
        </span>
        <div className={`h-[2px] w-[60px] ${gradientClass} mt-4 mb-8`} />
        <h2 className="font-oswald text-white uppercase tracking-[0.06em] font-semibold"
          style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
        >
          {heading}
        </h2>
        {description && (
          <p className="font-inter text-[#9a9a9a] text-base leading-relaxed mt-4 max-w-[600px]">
            {description}
          </p>
        )}
      </div>
    </ScrollReveal>
  )
}
