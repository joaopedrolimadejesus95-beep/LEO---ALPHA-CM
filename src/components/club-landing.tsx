"use client"

import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react"
import { useState } from "react"
import { ActivityModal } from "@/components/activity-modal"
import { InterestForm } from "@/components/interest-form"
import { InterestModal } from "@/components/interest-modal"
import { MobileDrawer } from "@/components/mobile-drawer"
import {
  ACTIVITIES,
  type ActivityDetail,
  CLUB_ADDRESS,
  CLUB_INSTAGRAM_URL,
  CLUB_LOGO_URL,
  FAQ_ITEMS,
  HERO_GALLERY,
  JOIN_STEPS,
  LEO_PILLARS,
  PARENT_BENEFITS,
  REAL_IMPACT_HIGHLIGHTS,
  TEEN_BENEFITS,
} from "@/data/club-data"

type AudienceTab = "jovens" | "pais"

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export default function ClubLanding() {
  const [slideIndex, setSlideIndex] = useState(0)
  const [selectedActivity, setSelectedActivity] =
    useState<ActivityDetail | null>(null)
  const [joinModalOpen, setJoinModalOpen] = useState(false)
  const [modalInterest, setModalInterest] = useState<string | undefined>(
    undefined
  )
  const [audienceTab, setAudienceTab] = useState<AudienceTab>("jovens")

  const currentSlide = HERO_GALLERY[slideIndex]

  const prevSlide = () => {
    setSlideIndex((prev) => (prev === 0 ? HERO_GALLERY.length - 1 : prev - 1))
  }

  const nextSlide = () => {
    setSlideIndex((prev) => (prev === HERO_GALLERY.length - 1 ? 0 : prev + 1))
  }

  const openJoinModal = (interest?: string) => {
    setModalInterest(interest)
    setJoinModalOpen(true)
  }

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (
      e.key === "ArrowRight" ||
      e.key === "ArrowLeft" ||
      e.key === "Home" ||
      e.key === "End"
    ) {
      e.preventDefault()
      const next: AudienceTab =
        e.key === "Home"
          ? "jovens"
          : e.key === "End"
            ? "pais"
            : audienceTab === "jovens"
              ? "pais"
              : "jovens"
      setAudienceTab(next)
      const nextBtn = document.getElementById(`tab-${next}`)
      nextBtn?.focus()
    }
  }

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      {/* Top institutional ribbon */}
      <div className="bg-[var(--wine-dark)] px-4 py-2 text-center text-[11px] font-semibold tracking-[0.12em] text-[#f7e2a4] uppercase">
        Distrito LEO LD-6 · Lions Clube de Campo Mourão · Jovens de 12 a 18 anos
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur-md">
        <div className="section-wrap flex min-h-16 items-center justify-between gap-4 sm:min-h-20">
          <a
            href="#inicio"
            aria-label="LEO Clube Alpha de Campo Mourão, voltar ao início"
            className="inline-flex shrink-0 items-center gap-3 text-[var(--wine)]"
          >
            <img
              src={CLUB_LOGO_URL}
              alt="Logotipo oficial do LEO Clube Alpha de Campo Mourão"
              className="h-11 w-11 rounded-full border border-[var(--gold)] object-cover"
            />
            <span className="grid gap-0.5 leading-none">
              <strong className="text-xs font-bold tracking-[0.16em] sm:text-[13px]">
                LEO CLUBE
              </strong>
              <span className="text-[9px] font-medium tracking-[0.15em] text-[var(--muted-ink)]">
                ALPHA · CAMPO MOURÃO
              </span>
            </span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 lg:flex"
          >
            <a
              href="#o-que-e-leo"
              className="text-xs font-semibold text-[#4d4543] transition-colors hover:text-[var(--wine)]"
            >
              O que é LEO
            </a>
            <a
              href="#atividades"
              className="text-xs font-semibold text-[#4d4543] transition-colors hover:text-[var(--wine)]"
            >
              O que fazemos
            </a>
            <a
              href="#jovens-e-pais"
              className="text-xs font-semibold text-[#4d4543] transition-colors hover:text-[var(--wine)]"
            >
              Jovens e Pais
            </a>
            <a
              href="#como-entrar"
              className="text-xs font-semibold text-[#4d4543] transition-colors hover:text-[var(--wine)]"
            >
              Como entrar
            </a>
            <a
              href="#duvidas"
              className="text-xs font-semibold text-[#4d4543] transition-colors hover:text-[var(--wine)]"
            >
              Dúvidas
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={CLUB_INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram oficial @leo.alpha.cm"
              className="hidden min-h-11 items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-4 text-[11px] font-bold tracking-[0.08em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--wine)] hover:text-[var(--wine)] sm:inline-flex"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-[var(--wine)]" />
              @leo.alpha.cm
            </a>
            <button
              type="button"
              onClick={() => openJoinModal()}
              className="hidden min-h-11 items-center gap-2 rounded-full bg-[var(--wine)] px-5 text-[11px] font-bold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[var(--wine-dark)] sm:inline-flex"
            >
              Quero participar
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <MobileDrawer onOpenJoinModal={() => openJoinModal()} />
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section
          id="inicio"
          aria-labelledby="hero-title"
          className="section-wrap grid items-center gap-10 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:py-20"
        >
          <div className="relative z-10">
            <p className="mb-5 flex items-center gap-2.5 text-[11px] font-bold tracking-[0.17em] text-[var(--wine)] uppercase">
              <span
                className="h-2 w-2 rounded-full bg-[var(--gold)]"
                aria-hidden="true"
              />
              Juventude que faz acontecer · 12 a 18 anos
            </p>

            <h1
              id="hero-title"
              className="font-editorial text-[clamp(2.55rem,5.2vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.035em] text-[var(--ink)]"
            >
              FAÇA AMIGOS,{" "}
              <span className="text-[var(--wine)] italic">LIDERE</span> E{" "}
              TRANSFORME.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--muted-ink)] sm:text-[17px]">
              O <strong>LEO Clube Alpha de Campo Mourão</strong> reúne jovens de
              12 a 18 anos para servir com propósito e paixão, criar amizades
              fora da rotina escolar e liderar ações reais na comunidade.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => openJoinModal()}
                className="inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-xl bg-[var(--wine)] px-7 text-xs font-bold tracking-[0.11em] text-white uppercase shadow-lg shadow-[var(--wine)]/15 transition-colors hover:bg-[var(--wine-dark)] sm:w-auto"
              >
                Quero fazer parte
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#atividades"
                className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl border border-[#d6c9c2] bg-white px-6 text-xs font-bold tracking-[0.1em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--wine)] hover:text-[var(--wine)] sm:w-auto"
              >
                Ver o que fazemos
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <ul className="mt-8 grid gap-2.5 border-t border-[var(--line)] pt-6 text-xs font-medium text-[var(--muted-ink)] sm:grid-cols-3">
              <li className="flex items-center gap-2">
                <Users className="h-4 w-4 shrink-0 text-[var(--wine)]" aria-hidden="true" />
                <span>Não precisa conhecer ninguém</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--wine)]" aria-hidden="true" />
                <span>Apoio do Lions Clube local</span>
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-[var(--wine)]" aria-hidden="true" />
                <span>Conheça sem compromisso</span>
              </li>
            </ul>
          </div>

          {/* Interactive Hero Photo Gallery */}
          <div className="relative">
            <figure className="relative pb-3 pl-3 sm:pb-6 sm:pl-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-0 bottom-0 left-0 border border-[var(--gold)] sm:top-6"
              />

              <div className="relative overflow-hidden bg-[#ece3dc]">
                <div className="relative">
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.alt}
                    className="h-[300px] w-full object-cover object-[center_45%] sm:h-[460px]"
                  />

                  {/* Top pill & counter */}
                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2 sm:top-4 sm:right-4 sm:left-4">
                    <span className="max-w-[72%] truncate rounded-full bg-[var(--paper)]/92 px-3 py-1 text-[10px] font-bold tracking-[0.09em] text-[var(--wine)] uppercase shadow-sm backdrop-blur-sm sm:max-w-none sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                      {currentSlide.tag}
                    </span>
                    <span className="font-editorial shrink-0 whitespace-nowrap rounded-full bg-[#211c1c]/80 px-3 py-1 text-xs font-medium tracking-[0.1em] text-white backdrop-blur-sm">
                      {currentSlide.indexLabel}
                    </span>
                  </div>

                  {/* Prev/Next controls inside image frame so figcaption never overlaps */}
                  <div className="absolute right-3 bottom-3 flex items-center gap-2 sm:right-4 sm:bottom-5">
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Foto anterior do clube"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[var(--ink)] shadow-md transition-colors hover:bg-[var(--gold)] hover:text-[var(--gold-ink)]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Próxima foto do clube"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[var(--ink)] shadow-md transition-colors hover:bg-[var(--gold)] hover:text-[var(--gold-ink)]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <figcaption className="relative flex flex-col gap-0.5 bg-[var(--wine)] px-4 py-3.5 text-white sm:absolute sm:bottom-0 sm:left-0 sm:w-[min(78%,360px)] sm:px-5">
                  <span className="text-[10px] font-bold tracking-[0.14em] text-[#f7e2a4] uppercase">
                    {currentSlide.location}
                  </span>
                  <span className="text-xs leading-snug text-white/95">
                    {currentSlide.caption}
                  </span>
                </figcaption>
              </div>
            </figure>

            {/* Interactive gallery thumbnails */}
            <div
              className="mt-3 grid grid-cols-2 gap-2 pl-3 sm:grid-cols-4 sm:gap-2.5 sm:pl-6"
              role="group"
              aria-label="Miniaturas da galeria do clube"
            >
              {HERO_GALLERY.map((slide, idx) => {
                const active = idx === slideIndex
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Ver foto ${idx + 1}: ${slide.tag}`}
                    aria-current={active ? "true" : undefined}
                    className={`group relative overflow-hidden rounded-lg border-2 text-left transition-all ${
                      active
                        ? "border-[var(--wine)] shadow-sm"
                        : "border-transparent opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt=""
                      className="h-12 w-full object-cover sm:h-16"
                    />
                    <span
                      className={`block truncate px-2.5 py-1.5 text-[11px] font-bold ${
                        active
                          ? "bg-[var(--wine)] text-white"
                          : "bg-[var(--paper-warm)] text-[var(--ink)]"
                      }`}
                    >
                      {slide.shortLabel}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        {/* O QUE É LEO (Liderança, Experiência, Oportunidade) */}
        <section
          id="o-que-e-leo"
          aria-labelledby="leo-pillars-title"
          className="border-y border-[var(--line)] bg-[var(--paper-warm)] bg-editorial-dots py-16 lg:py-22"
        >
          <div className="section-wrap">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="mb-3 text-[11px] font-bold tracking-[0.17em] text-[var(--wine)] uppercase">
                  Mais do que voluntariado
                </p>
                <h2
                  id="leo-pillars-title"
                  className="font-editorial text-[clamp(2rem,4vw,3.1rem)] leading-[1.08] font-medium tracking-[-0.03em]"
                >
                  O que significa ser{" "}
                  <span className="text-[var(--wine)]">L.E.O.?</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[var(--muted-ink)]">
                O movimento LEO faz parte do{" "}
                <strong>Lions Clubs International</strong>. Em Campo Mourão, o
                LEO Clube Alpha atua ligado ao <strong>Distrito LEO LD-6</strong>{" "}
                com patrocínio do <strong>Lions Clube de Campo Mourão</strong>.
              </p>
            </div>

            {/* Real Club Impact Highlights */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {REAL_IMPACT_HIGHLIGHTS.map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-2xl border border-[#dfc8ae] bg-white px-6 py-5"
                >
                  <p className="font-editorial text-3xl font-semibold text-[var(--wine)]">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs font-bold tracking-[0.1em] text-[var(--ink)] uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--muted-ink)]">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {LEO_PILLARS.map((pillar) => (
                <article
                  key={pillar.letter}
                  className="card-interactive rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-7 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-editorial inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--wine)] text-xl font-semibold text-[var(--gold)]">
                      {pillar.letter}
                    </span>
                    <span className="text-[11px] font-bold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
                      {pillar.subtitle}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-5 text-2xl font-medium text-[var(--ink)]">
                    {pillar.word}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted-ink)]">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ACTIVITIES INTERACTIVE SHOWCASE */}
        <section
          id="atividades"
          aria-labelledby="activities-title"
          className="section-wrap py-16 lg:py-24"
        >
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="mb-3 text-[11px] font-bold tracking-[0.17em] text-[var(--wine)] uppercase">
                Juntos, a gente vai mais longe
              </p>
              <h2
                id="activities-title"
                className="font-editorial text-[clamp(2.1rem,4vw,3.25rem)] leading-[1.06] font-medium tracking-[-0.03em]"
              >
                O que a gente{" "}
                <span className="text-[var(--wine)]">faz na prática?</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--muted-ink)]">
              Clique em qualquer frente abaixo para abrir os detalhes de como
              funciona, o que você aprende e exemplos reais de ações.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {ACTIVITIES.map((item) => (
              <article
                key={item.id}
                className="card-interactive group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-sm hover:border-[var(--wine)]/40 hover:shadow-lg"
              >
                <div className="relative h-64 overflow-hidden bg-[#eee8e2]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    style={{ objectPosition: item.objectPosition }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="font-editorial absolute top-3.5 left-3.5 grid h-9 w-9 place-items-center rounded-full bg-[var(--gold)] text-xs font-semibold text-[var(--gold-ink)] shadow">
                    {item.number}
                  </span>
                  <span className="absolute right-3.5 bottom-3.5 rounded-full bg-[#211c1c]/80 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-white uppercase backdrop-blur-sm">
                    {item.categoryLabel}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-editorial text-2xl font-medium text-[var(--ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted-ink)]">
                      {item.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[var(--line)] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedActivity(item)}
                      className="inline-flex min-h-11 w-full items-center justify-between rounded-xl bg-[var(--paper-warm)] px-4 text-xs font-bold tracking-[0.08em] text-[var(--wine)] uppercase transition-colors hover:bg-[var(--wine)] hover:text-white"
                    >
                      <span>Ver detalhes dessa frente</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* DUAL AUDIENCE TABS: JOVENS vs PAIS E RESPONSÁVEIS */}
        <section
          id="jovens-e-pais"
          aria-labelledby="audience-title"
          className="border-y border-[var(--line)] bg-[var(--paper-warm)] py-16 lg:py-24"
        >
          <div className="section-wrap">
            <div className="max-w-2xl">
              <p className="mb-3 text-[11px] font-bold tracking-[0.17em] text-[var(--wine)] uppercase">
                Feito para jovens, aprovado pelas famílias
              </p>
              <h2
                id="audience-title"
                className="font-editorial text-[clamp(2rem,3.8vw,3rem)] leading-[1.08] font-medium tracking-[-0.03em]"
              >
                Por que entrar para o{" "}
                <span className="text-[var(--wine)]">LEO Clube Alpha?</span>
              </h2>
            </div>

            {/* Accessible Tablist */}
            <div
              role="tablist"
              aria-label="Escolha o perfil de leitura"
              onKeyDown={handleTabKeyDown}
              className="mt-8 grid grid-cols-2 border-b border-[var(--line)] sm:flex"
            >
              <button
                type="button"
                role="tab"
                id="tab-jovens"
                aria-selected={audienceTab === "jovens"}
                tabIndex={audienceTab === "jovens" ? 0 : -1}
                onClick={() => setAudienceTab("jovens")}
                className={`leo-tab flex min-h-12 items-center justify-center gap-1.5 px-3 text-xs font-bold whitespace-nowrap transition-colors sm:justify-start sm:gap-2 sm:px-5 sm:text-sm ${
                  audienceTab === "jovens"
                    ? "text-[var(--wine)]"
                    : "text-[var(--muted-ink)] hover:text-[var(--ink)]"
                }`}
              >
                <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Para jovens{" "}
                  <span className="hidden sm:inline">(12 a 18 anos)</span>
                </span>
              </button>

              <button
                type="button"
                role="tab"
                id="tab-pais"
                aria-selected={audienceTab === "pais"}
                tabIndex={audienceTab === "pais" ? 0 : -1}
                onClick={() => setAudienceTab("pais")}
                className={`leo-tab flex min-h-12 items-center justify-center gap-1.5 px-3 text-xs font-bold whitespace-nowrap transition-colors sm:justify-start sm:gap-2 sm:px-5 sm:text-sm ${
                  audienceTab === "pais"
                    ? "text-[var(--wine)]"
                    : "text-[var(--muted-ink)] hover:text-[var(--ink)]"
                }`}
              >
                <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Para pais{" "}
                  <span className="hidden sm:inline">e responsáveis</span>
                </span>
              </button>
            </div>

            {/* Tab Panels */}
            <div className="mt-8">
              <div
                role="tabpanel"
                id="panel-jovens"
                aria-labelledby="tab-jovens"
                hidden={audienceTab !== "jovens"}
              >
                <div className="grid gap-5 md:grid-cols-2">
                  {TEEN_BENEFITS.map((benefit, index) => (
                    <div
                      key={benefit.title}
                      className="rounded-2xl border border-[var(--line)] bg-white p-6"
                    >
                      <span className="text-[11px] font-bold tracking-[0.14em] text-[var(--wine)] uppercase">
                        Motivo 0{index + 1}
                      </span>
                      <h3 className="font-editorial mt-2 text-xl font-medium text-[var(--ink)]">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--muted-ink)]">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div
                role="tabpanel"
                id="panel-pais"
                aria-labelledby="tab-pais"
                hidden={audienceTab !== "pais"}
              >
                <div className="grid gap-5 md:grid-cols-2">
                  {PARENT_BENEFITS.map((benefit, index) => (
                    <div
                      key={benefit.title}
                      className="rounded-2xl border border-[var(--line)] bg-white p-6"
                    >
                      <span className="text-[11px] font-bold tracking-[0.14em] text-[var(--wine)] uppercase">
                        Segurança 0{index + 1}
                      </span>
                      <h3 className="font-editorial mt-2 text-xl font-medium text-[var(--ink)]">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--muted-ink)]">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* JOIN SECTION WITH INLINE CONVERSION FORM */}
        <section
          id="como-entrar"
          aria-labelledby="join-title"
          className="relative overflow-hidden bg-[var(--wine)] py-16 text-white lg:py-24"
        >
          <span
            aria-hidden="true"
            className="font-editorial pointer-events-none absolute -right-6 -bottom-20 text-[clamp(180px,26vw,360px)] leading-none font-bold text-white/[0.045] select-none"
          >
            LEO
          </span>

          <div className="section-wrap relative z-10 grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <p className="mb-3 text-[11px] font-bold tracking-[0.17em] text-[#f5d987] uppercase">
                Sua próxima história começa aqui
              </p>
              <h2
                id="join-title"
                className="font-editorial text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[1.03] font-medium tracking-[-0.03em]"
              >
                Como <span className="text-[var(--gold)]">entrar?</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#f2dfe4] sm:text-base">
                Sem burocracia. Você conhece a turma em uma atividade real antes
                de decidir se quer se associar.
              </p>

              <ol className="mt-8 grid border-t border-white/20">
                {JOIN_STEPS.map((step) => (
                  <li
                    key={step.number}
                    className="grid grid-cols-[44px_1fr] gap-4 border-b border-white/20 py-5"
                  >
                    <span className="font-editorial grid h-10 w-10 place-items-center rounded-full border border-[var(--gold)] text-xs font-medium text-[var(--gold)]">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-editorial text-xl font-medium text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#f2dfe4]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-6 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--gold)]"
                    aria-hidden="true"
                  />
                  <div className="grid gap-1">
                    <span className="text-[11px] font-bold tracking-[0.14em] text-[#f5d987] uppercase">
                      Onde nos encontramos
                    </span>
                    <p className="font-editorial text-lg font-medium text-white">
                      {CLUB_ADDRESS.placeName}
                    </p>
                    <p className="text-sm text-[#f2dfe4]">
                      {CLUB_ADDRESS.street}
                    </p>
                    <p className="text-xs text-[#f2dfe4]/85">
                      {CLUB_ADDRESS.cityStateZip}
                    </p>
                    <a
                      href={CLUB_ADDRESS.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-lg border border-[var(--gold)]/70 bg-[var(--gold)]/15 px-3.5 text-xs font-bold tracking-[0.08em] text-[#f7e2a4] uppercase transition-colors hover:bg-[var(--gold)] hover:text-[var(--gold-ink)]"
                    >
                      Ver no Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between text-xs font-bold tracking-[0.12em] text-[#f5d987] uppercase">
                <span>Pré-cadastro rápido de interesse</span>
                <span>12 a 18 anos</span>
              </div>
              <InterestForm idPrefix="inline-join" />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="duvidas"
          aria-labelledby="faq-title"
          className="section-wrap grid gap-12 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:py-24"
        >
          <div>
            <p className="mb-3 text-[11px] font-bold tracking-[0.17em] text-[var(--wine)] uppercase">
              Transparência total
            </p>
            <h2
              id="faq-title"
              className="font-editorial text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-medium tracking-[-0.03em]"
            >
              Dúvidas de jovens,{" "}
              <span className="text-[var(--wine)]">pais e responsáveis.</span>
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--muted-ink)]">
              Ainda ficou alguma pergunta? Você pode chamar nossa equipe pelo
              Instagram ou preencher o pré-cadastro acima para conversarmos com
              calma.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => openJoinModal()}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--wine)] px-5 text-xs font-bold tracking-[0.09em] text-white uppercase transition-colors hover:bg-[var(--wine-dark)] sm:w-auto"
              >
                Enviar meu interesse
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={CLUB_INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[var(--line)] bg-white px-5 text-xs font-bold tracking-[0.09em] text-[var(--wine)] uppercase transition-colors hover:border-[var(--wine)] sm:w-auto"
              >
                Abrir Instagram
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="border-t border-[var(--line)]">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                open={item.defaultOpen}
                className="group border-b border-[var(--line)]"
              >
                <summary className="font-editorial flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-lg font-medium text-[var(--ink)] transition-colors hover:text-[var(--wine)] [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="relative h-5 w-5 shrink-0"
                  >
                    <span className="absolute top-2.5 left-0.5 h-0.5 w-4 bg-[var(--wine)]" />
                    <span className="absolute top-2.5 left-0.5 h-0.5 w-4 rotate-90 bg-[var(--wine)] transition-transform duration-200 group-open:rotate-0" />
                  </span>
                </summary>
                <p className="max-w-xl pb-6 text-sm leading-relaxed text-[var(--muted-ink)]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[var(--line)] bg-[var(--paper-warm)]">
        <div className="section-wrap grid gap-8 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <a
              href="#inicio"
              className="inline-flex items-center gap-3 text-[var(--wine)]"
            >
              <img
                src={CLUB_LOGO_URL}
                alt="Logotipo oficial do LEO Clube Alpha de Campo Mourão"
                className="h-11 w-11 rounded-full border border-[var(--gold)] object-cover"
              />
              <span className="grid gap-0.5 leading-none">
                <strong className="text-xs font-bold tracking-[0.16em]">
                  LEO CLUBE ALPHA
                </strong>
                <span className="text-[9px] font-medium tracking-[0.15em] text-[var(--muted-ink)]">
                  CAMPO MOURÃO · PARANÁ
                </span>
              </span>
            </a>
            <p className="font-editorial mt-4 max-w-xs text-sm italic text-[var(--muted-ink)]">
              “Servindo com propósito e paixão. Ação que transforma vidas.”
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-[0.14em] text-[var(--wine)] uppercase">
              Navegação
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-[var(--muted-ink)]">
              <li>
                <a href="#o-que-e-leo" className="hover:text-[var(--wine)]">
                  O que é o movimento LEO
                </a>
              </li>
              <li>
                <a href="#atividades" className="hover:text-[var(--wine)]">
                  O que fazemos na prática
                </a>
              </li>
              <li>
                <a href="#jovens-e-pais" className="hover:text-[var(--wine)]">
                  Para jovens e responsáveis
                </a>
              </li>
              <li>
                <a href="#como-entrar" className="hover:text-[var(--wine)]">
                  Como participar
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-[0.14em] text-[var(--wine)] uppercase">
              Conecte-se
            </h2>
            <div className="mt-3 grid gap-3">
              <a
                href={CLUB_INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[var(--ink)] hover:text-[var(--wine)]"
              >
                <InstagramIcon className="h-4 w-4 text-[var(--wine)]" />
                @leo.alpha.cm
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={CLUB_ADDRESS.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-start gap-2 text-sm text-[var(--muted-ink)] hover:text-[var(--wine)]"
              >
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--wine)]"
                  aria-hidden="true"
                />
                <span>
                  {CLUB_ADDRESS.street}
                  <span className="block text-xs">{CLUB_ADDRESS.cityStateZip}</span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => openJoinModal()}
                className="inline-flex min-h-11 w-fit items-center gap-2 rounded-xl bg-[var(--wine)] px-5 text-xs font-bold tracking-[0.09em] text-white uppercase transition-colors hover:bg-[var(--wine-dark)]"
              >
                Quero conhecer o clube
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--line)] py-4">
          <div className="section-wrap flex flex-wrap items-center justify-between gap-2 text-[11px] tracking-[0.1em] text-[var(--muted-ink)] uppercase">
            <span>LEO Clube Alpha de Campo Mourão · Distrito LD-6</span>
            <span>Patrocinado pelo Lions Clube de Campo Mourão · PR</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ActivityModal
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
        onJoinWithInterest={(interest) => openJoinModal(interest)}
      />

      <InterestModal
        isOpen={joinModalOpen}
        initialInterest={modalInterest}
        onClose={() => setJoinModalOpen(false)}
      />
    </div>
  )
}
