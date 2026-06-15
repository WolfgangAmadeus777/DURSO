import Image from 'next/image'
import { ArrowRight, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-navy text-navy-foreground"
    >
      {/* Background gradient: deep navy to subtle violet, as requested */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(120%_120%_at_85%_10%,oklch(0.45_0.18_290_/_0.55),transparent_55%),radial-gradient(110%_110%_at_10%_90%,oklch(0.55_0.2_258_/_0.45),transparent_55%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,transparent,oklch(0.15_0.03_265_/_0.4))]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-32 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pt-40 lg:pb-28">
        <div className="flex flex-col items-start">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-navy-foreground/90 backdrop-blur-sm">
            <span className="size-2 rounded-full bg-primary" />
            Agência Digital Brasileira
          </span>

          <h1 className="mt-6 text-pretty text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Soluções digitais que{' '}
            <span className="bg-gradient-to-r from-[oklch(0.7_0.16_258)] to-[oklch(0.72_0.15_300)] bg-clip-text text-transparent">
              transformam
            </span>{' '}
            o seu negócio
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-navy-foreground/75">
            Da estratégia à execução, ajudamos empresas a crescer no ambiente
            digital com marketing, desenvolvimento web, consultoria e tecnologia
            sob medida.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              render={<a href="#servicos" />}
              className="h-12 bg-primary px-6 text-base text-primary-foreground hover:bg-primary/90"
            >
              Nossos Serviços
              <ArrowRight className="size-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<a href="#contato" />}
              className="h-12 border-white/25 bg-white/5 px-6 text-base text-navy-foreground hover:bg-white/10 hover:text-navy-foreground"
            >
              <Phone className="size-5" />
              Fale Conosco
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-navy-foreground/70">
            <div>
              <span className="block text-2xl font-bold text-navy-foreground">
                +120
              </span>
              Clientes atendidos
            </div>
            <div className="hidden h-10 w-px bg-white/15 sm:block" />
            <div>
              <span className="block text-2xl font-bold text-navy-foreground">
                +250
              </span>
              Projetos entregues
            </div>
            <div className="hidden h-10 w-px bg-white/15 sm:block" />
            <div>
              <span className="block text-2xl font-bold text-navy-foreground">
                8 anos
              </span>
              De experiência
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-primary/30 to-[oklch(0.55_0.2_300_/_0.3)] blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-2xl backdrop-blur-sm">
            <Image
              src="/hero-digital.png"
              alt="Ilustração de soluções digitais com painéis, gráficos e conexões"
              width={720}
              height={720}
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
