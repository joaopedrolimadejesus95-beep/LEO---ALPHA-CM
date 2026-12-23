"use client"

import { X } from "lucide-react"
import { useEffect, useRef } from "react"
import { InterestForm } from "@/components/interest-form"

interface InterestModalProps {
  isOpen: boolean
  initialInterest?: string
  onClose: () => void
}

export function InterestModal({
  isOpen,
  initialInterest,
  onClose,
}: InterestModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => onClose()
    dialog.addEventListener("close", handleClose)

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
      aria-labelledby="join-modal-title"
      closedby="any"
      className="leo-dialog m-auto w-[min(560px,calc(100vw-24px))] max-h-[92svh] overflow-y-auto rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-6 text-[var(--ink)] shadow-2xl sm:p-8"
    >
      <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
        <div>
          <p className="text-[11px] font-bold tracking-[0.15em] text-[var(--wine)] uppercase">
            LEO Clube Alpha · Campo Mourão
          </p>
          <h1
            id="join-modal-title"
            className="font-editorial mt-1 text-2xl font-medium text-[var(--ink)] sm:text-3xl"
          >
            Quero conhecer o clube
          </h1>
          <p className="mt-1 text-sm text-[var(--muted-ink)]">
            Leva menos de 30 segundos. Prepare sua mensagem e fale direto com a
            nossa equipe.
          </p>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          autoFocus
          aria-label="Fechar formulário de interesse"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] transition-colors hover:border-[var(--wine)] hover:text-[var(--wine)]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="pt-5">
        <InterestForm
          compact
          idPrefix="modal-join"
          defaultInterest={initialInterest}
          onSuccessDone={() => dialogRef.current?.close()}
        />
      </div>
    </dialog>
  )
}
