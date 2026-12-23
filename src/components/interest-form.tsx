"use client"

import { ArrowUpRight, Check, Copy, RotateCcw, Send } from "lucide-react"
import { useEffect, useId, useRef, useState } from "react"
import { CLUB_INSTAGRAM_URL } from "@/data/club-data"

interface InterestFormProps {
  defaultInterest?: string
  compact?: boolean
  idPrefix?: string
  onSuccessDone?: () => void
}

const INTEREST_OPTIONS = [
  "Ações Sociais na comunidade",
  "Viagens, eventos e novas amizades",
  "Desenvolvimento, liderança e oratória",
  "Quero conhecer tudo na prática",
]

export function InterestForm({
  defaultInterest = "Quero conhecer tudo na prática",
  compact = false,
  idPrefix = "join",
  onSuccessDone,
}: InterestFormProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const fallbackNameId = useId()
  const prefix = idPrefix || fallbackNameId

  const [role, setRole] = useState<"jovem" | "responsavel">("jovem")
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [neighborhood, setNeighborhood] = useState("")
  const [interest, setInterest] = useState(defaultInterest)
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [statusMessage, setStatusMessage] = useState("")

  useEffect(() => {
    if (defaultInterest) {
      const matched = INTEREST_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(defaultInterest.toLowerCase().split(" ")[0])
      )
      setInterest(matched ?? "Quero conhecer tudo na prática")
    }
  }, [defaultInterest])

  // Sync :user-invalid fallback and aria-invalid after interaction
  useEffect(() => {
    const form = formRef.current
    if (!form) return

    const syncControlAria = (el: EventTarget | null) => {
      if (
        !(
          el instanceof HTMLInputElement ||
          el instanceof HTMLSelectElement ||
          el instanceof HTMLTextAreaElement
        )
      ) {
        return
      }
      const supportsUserInvalid = CSS.supports("selector(:user-invalid)")
      const invalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : !el.validity.valid

      if (!supportsUserInvalid) {
        el.classList.toggle("user-invalid-fallback", invalid)
        el.classList.toggle("user-valid-fallback", !invalid)
      }

      el.setAttribute("aria-invalid", invalid ? "true" : "false")
      const errorId = el.dataset.error
      if (errorId) {
        const ids = (el.getAttribute("aria-describedby") || "")
          .split(/\s+/)
          .filter((id) => id && id !== errorId)
        if (invalid) ids.push(errorId)
        if (ids.length) el.setAttribute("aria-describedby", ids.join(" "))
        else el.removeAttribute("aria-describedby")
      }
    }

    const onBlur = (e: FocusEvent) => syncControlAria(e.target)
    const onInput = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.getAttribute("aria-invalid") === "true") {
        syncControlAria(target)
      }
    }
    const onInvalid = (e: Event) => {
      const target = e.target as HTMLElement
      if (!CSS.supports("selector(:user-invalid)")) {
        target.classList.add("user-invalid-fallback")
      }
      target.setAttribute("aria-invalid", "true")
    }

    form.addEventListener("blur", onBlur, true)
    form.addEventListener("input", onInput)
    form.addEventListener("invalid", onInvalid, true)

    return () => {
      form.removeEventListener("blur", onBlur, true)
      form.removeEventListener("input", onInput)
      form.removeEventListener("invalid", onInvalid, true)
    }
  }, [submittedMessage])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid")
      firstInvalid?.focus()
      setStatusMessage("Revise os campos destacados antes de continuar.")
      return
    }

    const cleanName = name.trim()
    const cleanAge = age.trim()
    const cleanNeighborhood = neighborhood.trim()

    const intro =
      role === "jovem"
        ? `Oi, equipe do LEO Clube Alpha de Campo Mourão! Me chamo ${cleanName}, tenho ${cleanAge} anos`
        : `Olá, equipe do LEO Clube Alpha de Campo Mourão! Sou responsável por um(a) jovem de ${cleanAge} anos (meu nome é ${cleanName})`

    const placePart = cleanNeighborhood ? ` (${cleanNeighborhood})` : ""
    const message = `${intro}${placePart} e gostaria de conhecer o clube. Meu principal interesse é: ${interest}. Quando será a próxima reunião ou ação aberta para visitantes?`

    setSubmittedMessage(message)
    setStatusMessage(
      "Mensagem personalizada gerada com sucesso! Agora é só copiar e enviar no Instagram do clube."
    )
  }

  const handleCopy = async () => {
    if (!submittedMessage) return
    try {
      await navigator.clipboard.writeText(submittedMessage)
      setCopied(true)
      setStatusMessage("Mensagem copiada para a área de transferência.")
      setTimeout(() => setCopied(false), 3000)
    } catch {
      setStatusMessage(
        "Não foi possível copiar automaticamente. Selecione o texto acima para copiar."
      )
    }
  }

  const handleReset = () => {
    setSubmittedMessage(null)
    setCopied(false)
    setStatusMessage("")
  }

  if (submittedMessage) {
    return (
      <div className="grid gap-4 rounded-2xl border border-[#e4b83f]/60 bg-[#fffaf0] p-6 text-[var(--ink)]">
        <div role="status" aria-live="polite" className="grid gap-1.5">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#188038]/12 px-3 py-1 text-xs font-bold text-[#146c2e]">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Pronto para enviar!
          </span>
          <h3 className="font-editorial text-xl font-medium text-[var(--ink)]">
            Sua mensagem de boas-vindas foi montada
          </h3>
          <p className="text-sm text-[var(--muted-ink)]">
            Copie o texto abaixo e mande no direct do{" "}
            <strong className="text-[var(--wine)]">@leo.alpha.cm</strong> — a
            equipe já recebe seus dados certinhos para te convidar para a
            próxima ação.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-white p-4 text-sm leading-relaxed text-[var(--ink)]">
          {submittedMessage}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--wine)] bg-white px-4 text-xs font-bold tracking-[0.08em] text-[var(--wine)] uppercase transition-colors hover:bg-[var(--wine-soft)]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Mensagem copiada!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copiar mensagem
              </>
            )}
          </button>

          <a
            href={CLUB_INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() => onSuccessDone?.()}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--wine)] px-4 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[var(--wine-dark)]"
          >
            Abrir @leo.alpha.cm
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[var(--muted-ink)] underline underline-offset-4 hover:text-[var(--wine)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Editar minhas informações
        </button>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className={`grid gap-4 ${compact ? "" : "rounded-2xl border border-white/15 bg-white p-6 text-[var(--ink)] shadow-xl sm:p-7"}`}
    >
      <div role="status" aria-live="polite" className="visually-hidden">
        {statusMessage}
      </div>

      <fieldset className="grid gap-2 border-0 p-0">
        <legend className="text-xs font-bold tracking-[0.1em] text-[var(--wine)] uppercase">
          Quem está entrando em contato?
        </legend>
        <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
          <label
            className={`flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-colors ${
              role === "jovem"
                ? "border-[var(--wine)] bg-[var(--wine-soft)] text-[var(--wine)]"
                : "border-[#d8cec7] bg-white text-[var(--ink)] hover:border-[var(--wine)]/50"
            }`}
          >
            <input
              type="radio"
              name="role"
              value="jovem"
              checked={role === "jovem"}
              onChange={() => setRole("jovem")}
              className="accent-[var(--wine)]"
            />
            <span>Sou jovem (12–18)</span>
          </label>
          <label
            className={`flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-colors ${
              role === "responsavel"
                ? "border-[var(--wine)] bg-[var(--wine-soft)] text-[var(--wine)]"
                : "border-[#d8cec7] bg-white text-[var(--ink)] hover:border-[var(--wine)]/50"
            }`}
          >
            <input
              type="radio"
              name="role"
              value="responsavel"
              checked={role === "responsavel"}
              onChange={() => setRole("responsavel")}
              className="accent-[var(--wine)]"
            />
            <span>Sou pai/responsável</span>
          </label>
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-[1fr_130px]">
        <div className="grid gap-1">
          <label
            htmlFor={`${prefix}-name`}
            className="text-sm font-semibold text-[var(--ink)]"
          >
            Seu nome <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${prefix}-name`}
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            enterKeyHint="next"
            value={name}
            onChange={(e) => setName(e.target.value)}
            data-error={`${prefix}-name-err`}
            placeholder="Ex.: Maria Clara"
            className="leo-input"
          />
          <span id={`${prefix}-name-err`} className="field-error-msg">
            Informe seu nome com pelo menos 2 letras.
          </span>
        </div>

        <div className="grid gap-1">
          <label
            htmlFor={`${prefix}-age`}
            className="text-sm font-semibold text-[var(--ink)]"
          >
            {role === "jovem" ? "Sua idade" : "Idade do jovem"}{" "}
            <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${prefix}-age`}
            name="age"
            type="text"
            inputMode="numeric"
            pattern="1[2-8]"
            required
            enterKeyHint="next"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            data-error={`${prefix}-age-err`}
            placeholder="12 a 18"
            className="leo-input"
          />
          <span id={`${prefix}-age-err`} className="field-error-msg">
            Entre 12 e 18 anos.
          </span>
        </div>
      </div>

      <div className="grid gap-1">
        <label
          htmlFor={`${prefix}-neighborhood`}
          className="text-sm font-semibold text-[var(--ink)]"
        >
          Escola ou bairro em Campo Mourão{" "}
          <span className="font-normal text-[var(--muted-ink)]">(opcional)</span>
        </label>
        <input
          id={`${prefix}-neighborhood`}
          name="neighborhood"
          type="text"
          enterKeyHint="next"
          value={neighborhood}
          onChange={(e) => setNeighborhood(e.target.value)}
          placeholder="Ex.: Centro ou nome do colégio"
          className="leo-input"
        />
      </div>

      <div className="grid gap-1">
        <label
          htmlFor={`${prefix}-interest`}
          className="text-sm font-semibold text-[var(--ink)]"
        >
          O que mais chama sua atenção no clube?
        </label>
        <select
          id={`${prefix}-interest`}
          name="interest"
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className="leo-select"
        >
          {INTEREST_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="mt-1 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--wine)] px-6 text-xs font-bold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[var(--wine-dark)]"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Gerar convite e falar com o clube
      </button>

      <p className="text-center text-xs text-[var(--muted-ink)]">
        Sem taxa de inscrição. Ao gerar a mensagem, você envia direto pelo
        Instagram oficial <strong>@leo.alpha.cm</strong>.
      </p>
    </form>
  )
}
