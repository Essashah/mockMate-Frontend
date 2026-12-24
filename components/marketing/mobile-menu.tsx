"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";

import { Logo } from "@/components/logo";
import { ctaStyles } from "@/components/marketing/cta";
import { EASE_OUT } from "@/components/marketing/motion";

type MobileMenuProps = {
  links: readonly { id: string; label: string }[];
};

const noopSubscribe = () => () => {};

/** True after hydration, false on the server, without a render-time mismatch. */
function useIsClient() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

/** Full-screen section menu for phones. Text buttons only, no icons. */
export function MobileMenu({ links }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const isClient = useIsClient();
  const panelId = useId();
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    closeButton.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);

    const trigger = openButton.current;
    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={openButton}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
        className={ctaStyles("outline", "sm")}
      >
        Menu
      </button>

      {/* Portalled to <body>: the header's backdrop blur would otherwise trap a fixed panel inside it. */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {open && (
              <m.div
                id={panelId}
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-50 flex flex-col bg-ink-950 px-5 pb-8"
              >
                <div className="flex h-16 items-center justify-between">
                  <Logo tone="light" />
                  <button
                    ref={closeButton}
                    type="button"
                    onClick={() => setOpen(false)}
                    className={ctaStyles("outline", "sm")}
                  >
                    Close
                  </button>
                </div>

                <nav aria-label="Sections" className="mt-10 flex-1">
                  <ol className="border-t border-white/10">
                    {links.map((link, index) => (
                      <m.li
                        key={link.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.5,
                          ease: EASE_OUT,
                          delay: 0.05 + index * 0.06,
                        }}
                        className="border-b border-white/10"
                      >
                        <a
                          href={`#${link.id}`}
                          onClick={() => setOpen(false)}
                          className="flex items-baseline gap-4 py-5 font-display-tight text-5xl font-bold text-bone transition-colors active:text-marker"
                        >
                          <span className="font-marks text-xs font-normal text-marker marks-narrow">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {link.label}
                        </a>
                      </m.li>
                    ))}
                  </ol>
                </nav>

                <m.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.25 }}
                  className="grid gap-3"
                >
                  <Link href="/signup" className={ctaStyles("solid")}>
                    Start practising free
                  </Link>
                  <Link href="/login" className={ctaStyles("outline")}>
                    Log in
                  </Link>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
