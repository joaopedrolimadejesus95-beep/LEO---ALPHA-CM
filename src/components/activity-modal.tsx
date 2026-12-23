"use client"

import { ArrowUpRight, CheckCircle2, Sparkles, X } from "lucide-react"
import { useEffect, useRef } from "react"
import type { ActivityDetail } from "@/data/club-data"

interface ActivityModalProps {
  activity: ActivityDetail | null
  onClose: () => void
  onJoinWithInterest: (interest: string) => void
}

export function ActivityModal({
  activity,
  onClose,
  onJoinWithInterest,
}: ActivityModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (activity && !dialog.open) {
      dialog.showModal()
    } else if (!activity && dialog.open) {
      dialog.close()
    }
  }, [activity])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      onClose()
    }
    dialog.addEventListener("close", handleClose)

    // Fallback for browsers without native dialog closedby="any"
    let cleanupFallback: (() => void) | undefined
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect()
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
      }
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e)
      }
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close()
      }
      dialog.addEventListener("pointerdown", onPointerDown)
      dialog.addEventListener("pointerup", onPointerUp)
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onPointerDown)
        dialog.removeEventListener("pointerup", onPointerUp)
      }
    }

    return () => {
      dialog.removeEventListener("close", handleClose)
      cleanupFallback?.()
    }
  }, [onClose])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="activity-modal-title"
      closedby="any"
      className="leo-dialog m-auto w-[min(720px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-0 text-[var(--ink)] shadow-2xl"
    >
      {activity ? (
        <div className="relative">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            autoFocus
            aria-label="Fechar detalhes da atividade"
            className="absolute top-3.5 right-3.5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[var(--ink)] shadow-md transition-colors hover:bg-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="grid max-h-[90svh] overflow-y-auto">
            <div className="relative h-56 w-full overflow-hidden bg-[#ece3dc] sm:h-72">
              <img
                src={activity.image}
                alt={activity.alt}
                style={{ objectPosition: activity.objectPosition }}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211c1c]/80 via-[#211c1c]/20 to-transparent" />
              <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--gold)] px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[var(--gold-ink)] uppercase">
                    {activity.number} · {activity.categoryLabel}
                  </span>
                  <h1
                    id="activity-modal-title"
                    className="font-editorial mt-2 text-2xl font-medium text-white sm:text-3xl"
                  >
                    {activity.title}
                  </h1>
                </div>
              </div>
            </div>

            <div className="grid gap-6 p-6 sm:p-8">
              <p className="text-base leading-relaxed text-[var(--muted-ink)]">
                {activity.shortDescription}
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--line)] bg-[var(--paper-warm)] p-5">
                  <h2 className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[var(--wine)] uppercase">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    Como funciona na prática
                  </h2>
                  <ul className="mt-3 grid gap-2.5 text-sm text-[var(--ink)]">
                    {activity.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--wine)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[var(--line)] bg-white p-5">
                  <h2 className="text-xs font-bold tracking-[0.12em] text-[var(--wine)] uppercase">
                    O que você desenvolve
                  </h2>
                  <ul className="mt-3 grid gap-2 text-sm text-[var(--ink)]">
                    {activity.whatYouLearn.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]"
                          aria-hidden="true"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="mt-5 text-xs font-bold tracking-[0.12em] text-[var(--muted-ink)] uppercase">
                    Exemplos de ações
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activity.exampleActions.map((example) => (
                      <span
                        key={example}
                        className="rounded-full border border-[var(--line)] bg-[var(--paper-warm)] px-3 py-1 text-xs font-medium text-[var(--ink)]"
                      >
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-[var(--line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--line)] bg-white px-5 text-xs font-bold tracking-[0.08em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--ink)]"
                >
                  Voltar para o site
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const chosen = activity.title
                    dialogRef.current?.close()
                    onJoinWithInterest(chosen)
                  }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--wine)] px-6 text-xs font-bold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[var(--wine-dark)]"
                >
                  {activity.callToActionText}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
