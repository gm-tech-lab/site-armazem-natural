"use client";

import React, { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import CloseIcon from "@mui/icons-material/Close";
import { useIsClient } from "@/hooks/use-is-client";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  /** "center": diálogo centralizado (padrão). "end": painel deslizando pela borda direita (carrinho, filtros). */
  placement?: "center" | "end";
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/**
 * Modal/drawer genérico: portal para document.body (não é aninhado dentro
 * do Header, mas qualquer ancestral com blur/transform quebraria
 * position:fixed, então o portal é sempre a opção segura), trava de foco
 * simples, Esc fecha, clique no fundo fecha, e o foco volta pro elemento
 * que abriu ao fechar.
 */
export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, footer, placement = "center" }) => {
  const isClient = useIsClient();
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const dialogNode = dialogRef.current;
    const focusable = dialogNode?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    focusable?.[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previouslyFocused.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isClient || !isOpen) return null;

  const isDrawer = placement === "end";

  return createPortal(
    <div
      className={
        isDrawer
          ? "fixed inset-0 z-[100] flex justify-end"
          : "fixed inset-0 z-[100] flex items-end sm:items-center justify-center"
      }
    >
      <button
        type="button"
        aria-label="Fechar"
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-[2px] cursor-default"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={
          isDrawer
            ? "relative w-full sm:max-w-md h-full bg-surface shadow-2xl flex flex-col overflow-hidden"
            : "relative w-full sm:max-w-lg sm:m-4 max-h-[88vh] sm:max-h-[85vh] bg-surface rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden"
        }
      >
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-stone-200 shrink-0">
          <h2 id={titleId} className="font-headline text-lg font-semibold text-primary">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="w-9 h-9 rounded-full flex items-center justify-center text-stone-500 hover:bg-stone-100 hover:text-stone-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary shrink-0 cursor-pointer"
          >
            <CloseIcon fontSize="small" />
          </button>
        </div>

        <div className="px-6 py-5 overflow-y-auto text-sm text-stone-600 leading-relaxed space-y-4 flex-1">
          {children}
        </div>

        {footer && (
          <div className="px-6 py-4 border-t border-stone-200 bg-stone-50 flex flex-col sm:flex-row gap-3 sm:justify-end shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
};
