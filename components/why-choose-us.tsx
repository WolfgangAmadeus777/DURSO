import { ShieldCheck, Zap, Users, TrendingUp, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const differentials = [
  {
    icon: TrendingUp,
    title: 'Foco em resultados',
    text: 'Cada estratégia é guiada por dados e metas claras, com relatórios transparentes de desempenho.',
  },
  {
    icon: Users,
    title: 'Atendimento próximo',
    text: 'Você fala diretamente com quem executa. Parceria de verdade, sem intermediários.',
  },
  {
    icon: Zap,
    title: 'Agilidade na entrega',
    text: 'Processos otimizados que garantem velocidade sem abrir mão da qualidade.',
  },
  {
    icon: ShieldCheck,
    title: 'Confiança e segurança',
    text: 'Empresa formalizada e comprometida com a LGPD e a proteção dos seus dados.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Por que nos escolher
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Um parceiro digital em quem você pode confiar
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Mais do que prestadores de serviço, nos tornamos parte do seu time.
            Unimos experiência técnica, transparência e dedicação para entregar
            soluções que realmente fazem a diferença.
          </p>
          <Button
            size="lg"
            render={<a href="#contato" />}
            className="mt-8 h-12 bg-primary px-6 text-base text-primary-foreground hover:bg-primary/90"
          >
            Comece agora
            <ArrowRight className="size-5" />
          </Button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {differentials.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                <item.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-semibold text-card-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
