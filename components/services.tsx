import {
  Megaphone,
  Code2,
  Lightbulb,
  Share2,
  Search,
  Cpu,
} from 'lucide-react'

const services = [
  {
    icon: Megaphone,
    title: 'Marketing Digital',
    text: 'Campanhas estratégicas em Google Ads, Meta Ads e e-mail marketing para atrair, converter e fidelizar clientes.',
  },
  {
    icon: Code2,
    title: 'Desenvolvimento Web',
    text: 'Sites, landing pages e sistemas sob medida, rápidos, responsivos e otimizados para conversão.',
  },
  {
    icon: Lightbulb,
    title: 'Consultoria Digital',
    text: 'Diagnóstico completo e planejamento estratégico para acelerar a transformação digital do seu negócio.',
  },
  {
    icon: Share2,
    title: 'Gestão de Redes Sociais',
    text: 'Planejamento de conteúdo, design e gestão completa das suas redes para fortalecer a sua marca.',
  },
  {
    icon: Search,
    title: 'SEO',
    text: 'Otimização para mecanismos de busca que aumenta a visibilidade e o tráfego orgânico do seu site.',
  },
  {
    icon: Cpu,
    title: 'Soluções em Tecnologia',
    text: 'Automações, integrações e ferramentas personalizadas para tornar a sua operação mais eficiente.',
  },
]

export function Services() {
  return (
    <section id="servicos" className="bg-secondary/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Nossos serviços
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tudo o que sua empresa precisa para crescer no digital
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Combinamos diferentes especialidades para entregar resultados
            completos e mensuráveis.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
            >
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100"
              />
              <span className="flex size-14 items-center justify-center rounded-2xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="size-7" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-card-foreground">
                {service.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {service.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
