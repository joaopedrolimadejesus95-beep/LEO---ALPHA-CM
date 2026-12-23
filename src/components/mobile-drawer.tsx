"use client"

import { ArrowUpRight, Menu, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { CLUB_INSTAGRAM_URL, CLUB_LOGO_URL } from "@/data/club-data"

interface MobileDrawerProps {
  onOpenJoinModal: () => void
}

const NAV_LINKS = [
  { href: "#o-que-e-leo", label: "O que é LEO" },
  { href: "#atividades", label: "Atividades" },
  { href: "#jovens-e-pais", label: "Jovens e Pais" },
  { href: "#como-entrar", label: "Como entrar" },
  { href: "#duvidas", label: "Dúvidas" },
]

export function MobileDrawer({ onOpenJoinModal }: MobileDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => setIsOpen(false)
    dialog.addEventListener("close", handleClose)
    return () => dialog.removeEventListener("close", handleClose)
  }, [])

  const openDrawer = () => {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    dialog.showModal()
    setIsOpen(true)
  }

  const closeDrawer = () => {
    const dialog = dialogRef.current
    if (dialog?.open) dialog.close()
  }

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeDrawer()
    }
  }

  const handleLinkClick = () => {
    closeDrawer()
  }

  return (
    <>
      <button
        type="button"
        onClick={openDrawer}
        aria-label="Abrir menu de navegação"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-drawer"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#dfd5ce] bg-white text-[var(--wine)] transition-colors hover:border-[var(--wine)] hover:bg-[var(--wine-soft)] lg:hidden"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Menu de navegação"
        onClick={handleBackdropClick}
        className="leo-drawer"
      >
        <nav className="leo-drawer-sheet flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-5">
              <div className="flex items-center gap-2.5">
                <img
                  src={CLUB_LOGO_URL}
                  alt="Logotipo do LEO Clube Alpha de Campo Mourão"
                  className="h-10 w-10 rounded-full border border-[var(--gold)] object-cover"
                />
                <div className="leading-tight">
                  <strong className="block text-xs tracking-[0.16em] text-[var(--wine)]">
                    LEO CLUBE
                  </strong>
                  <span className="block text-[10px] tracking-[0.14em] text-[var(--muted-ink)]">
                    ALPHA · CAMPO MOURÃO
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label="Fechar menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] transition-colors hover:border-[var(--wine)] hover:text-[var(--wine)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <ul className="mt-6 grid gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className="flex min-h-12 items-center justify-between rounded-xl px-3 text-base font-medium text-[var(--ink)] transition-colors hover:bg-[var(--wine-soft)] hover:text-[var(--wine)]"
                  >
                    <span>{item.label}</span>
                    <span className="text-sm text-[var(--muted-ink)]" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3 border-t border-[var(--line)] pt-5">
            <button
              type="button"
              onClick={() => {
                closeDrawer()
                onOpenJoinModal()
              }}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--wine)] px-5 text-xs font-bold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[var(--wine-dark)]"
            >
              Quero participar
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={CLUB_INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#d6c9c2] bg-white px-5 text-xs font-bold tracking-[0.08em] text-[var(--wine)] uppercase transition-colors hover:border-[var(--wine)]"
            >
              Instagram @leo.alpha.cm
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      </dialog>
    </>
  )
}
