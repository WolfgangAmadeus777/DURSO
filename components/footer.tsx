'use client'

import { useState } from 'react'
import { Sparkles, Phone, Mail, Building2 } from 'lucide-react'
import { company, navLinks } from '@/lib/site-data'
import { LegalModal } from '@/components/legal-modal'
import {
  PrivacyContent,
  TermsContent,
  CookiesContent,
} from '@/components/legal-content'

const serviceLinks = [
  'Marketing Digital',
  'Desenvolvimento Web',
  'Consultoria Digital',
  'Gestão de Redes Sociais',
  'SEO',
  'Soluções em Tecnologia',
]

type ModalKey = 'privacy' | 'terms' | 'cookies' | null

export function Footer() {
  const [modal, setModal] = useState<ModalKey>(null)

  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Sparkles className="size-5" />
              </span>
              <span className="font-semibold">Durso Digital</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-navy-foreground/70">
              Soluções digitais completas para transformar e acelerar o
              crescimento da sua empresa no ambiente online.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Navegação
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-navy-foreground/70">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-navy-foreground">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Serviços
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-navy-foreground/70">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a href="#servicos" className="hover:text-navy-foreground">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Contato
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-navy-foreground/70">
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-primary-foreground" />
                <a href={`tel:${company.phoneHref}`} className="hover:text-navy-foreground">
                  {company.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-primary-foreground" />
                <a
                  href={`mailto:${company.email}`}
                  className="break-all hover:text-navy-foreground"
                >
                  {company.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Building2 className="size-4 shrink-0 text-primary-foreground" />
                <span>CNPJ: {company.cnpj}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-navy-foreground/60 sm:flex-row">
          <p className="text-center sm:text-left">
            © 2025 {company.name}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => setModal('privacy')}
              className="hover:text-navy-foreground"
            >
              Política de Privacidade
            </button>
            <span className="hidden text-white/20 sm:inline">|</span>
            <button
              type="button"
              onClick={() => setModal('terms')}
              className="hover:text-navy-foreground"
            >
              Termos de Uso
            </button>
            <span className="hidden text-white/20 sm:inline">|</span>
            <button
              type="button"
              onClick={() => setModal('cookies')}
              className="hover:text-navy-foreground"
            >
              Política de Cookies
            </button>
          </div>
        </div>
      </div>

      <LegalModal
        open={modal === 'privacy'}
        onClose={() => setModal(null)}
        title="Política de Privacidade"
      >
        <PrivacyContent />
      </LegalModal>
      <LegalModal
        open={modal === 'terms'}
        onClose={() => setModal(null)}
        title="Termos de Uso"
      >
        <TermsContent />
      </LegalModal>
      <LegalModal
        open={modal === 'cookies'}
        onClose={() => setModal(null)}
        title="Política de Cookies"
      >
        <CookiesContent />
      </LegalModal>
    </footer>
  )
}
