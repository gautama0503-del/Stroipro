import SectionHeader from '@/components/SectionHeader'
import ScrollReveal from '@/components/ScrollReveal'

const projects = [
  {
    category: 'ЖИЛАЯ НЕДВИЖИМОСТЬ',
    title: 'Коттеджный посёлок «Изумрудный»',
    image: '/images/project-1.jpg',
  },
  {
    category: 'КОММЕРЧЕСКАЯ НЕДВИЖИМОСТЬ',
    title: 'Бизнес-центр «Премьер»',
    image: '/images/project-2.jpg',
  },
  {
    category: 'ПРОМЫШЛЕННЫЕ ОБЪЕКТЫ',
    title: 'Завод по переработке металлов',
    image: '/images/project-3.jpg',
  },
  {
    category: 'ЖИЛАЯ НЕДВИЖИМОСТЬ',
    title: 'Жилой комплекс «Солнечный»',
    image: '/images/project-4.jpg',
  },
  {
    category: 'РЕКОНСТРУКЦИЯ',
    title: 'Реставрация исторического особняка',
    image: '/images/project-5.jpg',
  },
  {
    category: 'КОММЕРЧЕСКАЯ НЕДВИЖИМОСТЬ',
    title: 'Торговый центр «Галерея»',
    image: '/images/project-6.jpg',
  },
]

export default function Portfolio() {
  return (
    <section id="work" className="bg-[#111111] py-20 md:py-[120px] px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          label="ПОРТФОЛИО"
          heading="НАШИ РАБОТЫ"
          description="Реализованные проекты по всей России — от частных домов до промышленных комплексов."
        />

        <ScrollReveal stagger={150}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer border border-[#2a2a2a] hover:border-[#00f3ff] hover:shadow-[0_0_30px_rgba(0,243,255,0.1)] transition-all duration-300"
              >
                {/* Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="font-inter text-xs font-semibold tracking-[0.12em] uppercase text-[#00f3ff]">
                    {project.category}
                  </span>
                  <h3 className="font-oswald text-[22px] font-semibold uppercase tracking-[0.04em] text-white mt-2 leading-tight">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
