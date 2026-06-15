'use client'

import { useEffect, useState } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { company, navLinks } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-border/60 bg-background/80 backdrop-blur-xl shadow-sm'
          : 'bg-transparent',
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className={cn(
            'flex items-center gap-2.5 font-semibold transition-colors',
            scrolled ? 'text-foreground' : 'text-navy-foreground',
          )}
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
            <Sparkles className="size-5" />
          </span>
          <span className="hidden text-base leading-tight sm:block">
            Durso
            <span className="block text-xs font-normal opacity-70">
              Serviços Digitais
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                scrolled
                  ? 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  : 'text-navy-foreground/80 hover:bg-white/10 hover:text-navy-foreground',
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button
            render={<a href="#contato" />}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Fale Conosco
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          className={cn(
            'flex size-10 items-center justify-center rounded-lg transition-colors md:hidden',
            scrolled
              ? 'text-foreground hover:bg-muted'
              : 'text-navy-foreground hover:bg-white/10',
          )}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border/60 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-foreground hover:bg-muted"
              >
                {link.label}
              </a>
            ))}
            <Button
              render={<a href="#contato" />}
              onClick={() => setOpen(false)}
              className="mt-2 w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Fale Conosco
            </Button>
            <p className="mt-3 px-3 text-xs text-muted-foreground">
              {company.phone}
            </p>
          </div>
        </div>
      )}
    </header>
  )
}
