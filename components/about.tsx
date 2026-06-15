'use client'

import { useEffect, useRef, useState } from 'react'
import { Target, Eye, Heart } from 'lucide-react'

const pillars = [
  {
    icon: Target,
    title: 'Missão',
    text: 'Impulsionar o crescimento de empresas por meio de soluções digitais inteligentes, acessíveis e orientadas a resultados.',
  },
  {
    icon: Eye,
    title: 'Visão',
    text: 'Ser referência nacional em serviços digitais, reconhecida pela inovação, transparência e pelo impacto real nos negócios dos nossos clientes.',
  },
  {
    icon: Heart,
    title: 'Valores',
    text: 'Compromisso, ética, inovação contínua e parceria de verdade. Cada projeto é tratado como se fosse o nosso próprio.',
  },
]

const stats = [
  { value: 120, suffix: '+', label: 'Clientes satisfeitos' },
  { value: 250, suffix: '+', label: 'Projetos concluídos' },
  { value: 8, suffix: ' anos', label: 'De experiência' },
  { value: 98, suffix: '%', label: 'Taxa de retenção' },
]

function Counter({
  value,
  suffix,
  start,
}: {
  value: number
  suffix: string
  start: boolean
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    let frame = 0
    const total = 48
    const timer = setInterval(() => {
      frame++
      const progress = 1 - Math.pow(1 - frame / total, 3)
      setCount(Math.round(value * progress))
      if (frame >= total) {
        setCount(value)
        clearInterval(timer)
      }
    }, 16)
    return () => clearInterval(timer)
  }, [start, value])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export function About() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="sobre" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Sobre a empresa
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Parceira estratégica na jornada digital da sua empresa
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            A Durso Empreendimentos & Serviços Digitais é uma agência brasileira
            que une criatividade, estratégia e tecnologia para gerar resultados
            reais. Atuamos lado a lado com nossos clientes para construir marcas
            fortes e presenças digitais que convertem.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
                <pillar.icon className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-card-foreground">
                {pillar.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>

        <div
          ref={ref}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-card p-8 text-center"
            >
              <div className="text-4xl font-bold tracking-tight text-primary">
                <Counter
                  value={stat.value}
                  suffix={stat.suffix}
                  start={visible}
                />
              </div>
              <p className="mt-2 text-sm font-medium text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
