"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

const EXIT_MS = 220;

const emptySubscribe = () => () => {};

type ModalShellProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  variant: "sheet" | "cinema" | "document";
  initialFocusRef?: RefObject<HTMLElement | null>;
  children: ReactNode;
  className?: string;
};

export default function ModalShell({
  open,
  onClose,
  labelledBy,
  variant,
  initialFocusRef,
  children,
  className = "",
}: ModalShellProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const [present, setPresent] = useState(open);
  const [state, setState] = useState<"open" | "closed">(open ? "open" : "closed");
  const [prevOpen, setPrevOpen] = useState(open);
  const panelRef = useRef<HTMLDivElement>(null);

  // Sync presence/state when `open` changes (render-time adjustment, not an effect)
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setPresent(true);
      setState("open");
    } else if (present) {
      setState("closed");
    }
  }

  useEffect(() => {
    if (!present || state !== "closed") return;
    const timer = window.setTimeout(() => setPresent(false), EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [present, state]);

  useEffect(() => {
    if (!present || state !== "open") return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTarget =
      initialFocusRef?.current ??
      panelRef.current?.querySelector<HTMLElement>(FOCUSABLE);
    focusTarget?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter(
        (el) =>
          !el.hasAttribute("disabled") && el.getClientRects().length > 0,
      );

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (active === first || !panelRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !panelRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [present, state, onClose, initialFocusRef]);

  if (!mounted || !present) return null;

  return createPortal(
    <div
      className={`modal-root modal-root--${variant}`}
      data-state={state}
      role="presentation"
    >
      <button
        type="button"
        className="modal-backdrop grain"
        aria-label="Close dialog"
        data-state={state}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        className={`modal-panel modal-panel--${variant} ${className}`.trim()}
        data-state={state}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        onAnimationEnd={(event) => {
          if (event.target !== event.currentTarget) return;
          if (state === "closed") setPresent(false);
        }}
      >
        {variant === "sheet" || variant === "document" ? (
          <span className="modal-accent-bar" aria-hidden />
        ) : null}
        {children}
      </div>
    </div>,
    document.body,
  );
}
