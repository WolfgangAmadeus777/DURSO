'use client'

import { useState } from 'react'
import {
  Phone,
  Mail,
  Building2,
  Send,
  CheckCircle2,
  MapPin,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { company } from '@/lib/site-data'

const inputClasses =
  'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-primary/20'

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
    e.currentTarget.reset()
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="contato" className="bg-secondary/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Contato
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Vamos conversar sobre o seu projeto
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Preencha o formulário ou entre em contato pelos nossos canais. Nossa
            equipe responde o mais rápido possível.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-card-foreground"
                  >
                    Nome
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Seu nome completo"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-card-foreground"
                  >
                    Telefone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="(00) 00000-0000"
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-card-foreground"
                >
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="voce@email.com"
                  className={inputClasses}
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-card-foreground"
                >
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Conte-nos sobre o seu projeto ou necessidade..."
                  className={`${inputClasses} resize-none`}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="mt-6 h-12 w-full bg-primary text-base text-primary-foreground hover:bg-primary/90 sm:w-auto"
              >
                {sent ? (
                  <>
                    <CheckCircle2 className="size-5" />
                    Mensagem enviada!
                  </>
                ) : (
                  <>
                    <Send className="size-5" />
                    Enviar mensagem
                  </>
                )}
              </Button>

              {sent && (
                <p className="mt-3 text-sm text-primary">
                  Obrigado pelo contato! Retornaremos em breve.
                </p>
              )}
            </form>
          </div>

          <div className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4 rounded-2xl bg-navy p-6 text-navy-foreground shadow-lg sm:p-8">
              <h3 className="text-xl font-semibold">Informações de contato</h3>
              <p className="text-sm leading-relaxed text-navy-foreground/70">
                Estamos prontos para atender você e tirar todas as suas dúvidas.
              </p>

              <ul className="mt-2 flex flex-col gap-5">
                <li className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-primary-foreground">
                    <Phone className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-navy-foreground/60">
                      Telefone
                    </p>
                    <a
                      href={`tel:${company.phoneHref}`}
                      className="font-medium hover:underline"
                    >
                      {company.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-primary-foreground">
                    <Mail className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-navy-foreground/60">
                      E-mail
                    </p>
                    <a
                      href={`mailto:${company.email}`}
                      className="font-medium break-all hover:underline"
                    >
                      {company.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-primary-foreground">
                    <Building2 className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-navy-foreground/60">
                      CNPJ
                    </p>
                    <p className="font-medium">{company.cnpj}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-primary-foreground">
                    <MapPin className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-navy-foreground/60">
                      Atendimento
                    </p>
                    <p className="font-medium">Brasil — 100% online</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
