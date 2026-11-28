import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import React, { useCallback, useEffect, useRef } from "react";
import { ContactForm } from "./ContactForm";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const BACKDROP_EASE = [0.2, 0.6, 0.2, 1] as const;

export function ContactModal({ open, onClose }: ContactModalProps): React.ReactElement {
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const onKeyDown = useCallback(
    (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    const firstField = panelRef.current?.querySelector<HTMLElement>("input, textarea, button");
    firstField?.focus();

    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused.current?.focus();
    };
  }, [open, onKeyDown]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="contact-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            className="contact-modal-backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: BACKDROP_EASE }}
          />
          <motion.div
            ref={panelRef}
            className="contact-modal-panel"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 2, scale: 0.99 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 2, scale: 0.99 }}
            transition={{ duration: reduceMotion ? 0.18 : 0.14, ease: BACKDROP_EASE }}
          >
            <div className="contact-modal-header">
              <div>
                <p className="contact-modal-kicker">Get in touch</p>
                <h2 id="contact-modal-title" className="contact-modal-title">
                  Let&rsquo;s build something
                </h2>
                <p className="contact-modal-subtitle">
                  Tell me about the project, the timeline, or just say hello.
                </p>
              </div>
              <button
                type="button"
                className="contact-modal-close"
                onClick={onClose}
                aria-label="Close contact form"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <ContactForm onClose={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
