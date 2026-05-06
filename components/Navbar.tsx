"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-white/10 bg-[var(--color-background)]">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-9 w-9 place-items-center rounded-[var(--radius)] bg-[var(--color-background-secondary)]">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-[var(--color-primary)]"
            >
              <path d="M10 8.5v7l6-3.5-6-3.5Z" fill="currentColor" />
            </svg>
          </span>
          <span className="text-base font-semibold tracking-tight text-[var(--color-text-primary)]">
            trenfotball
          </span>
        </Link>

        <div className="hidden items-center gap-4 text-sm md:flex">
          <Link
            href="/om-oss"
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
          >
            Om oss
          </Link>
          <Link
            href="/ovelser"
            className="rounded-[var(--radius)] bg-[var(--color-primary)] px-4 py-2 font-medium text-black hover:brightness-95"
          >
            Øvelser
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-[var(--radius)] p-2 text-[var(--color-text-primary)] hover:bg-white/5 md:hidden"
          aria-label={open ? "Lukk meny" : "Åpne meny"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M18 6 6 18M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </nav>

      {open ? (
        <div className="md:hidden">
          <div className="mx-auto w-full max-w-6xl px-6 pb-4">
            <div className="rounded-[var(--radius)] border border-white/10 bg-[var(--color-background-secondary)] p-3">
              <Link
                href="/om-oss"
                className="block rounded-[var(--radius)] px-3 py-2 text-sm text-[var(--color-text-primary)] hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                Om oss
              </Link>
              <Link
                href="/ovelser"
                className="mt-2 block rounded-[var(--radius)] bg-[var(--color-primary)] px-3 py-2 text-center text-sm font-medium text-black hover:brightness-95"
                onClick={() => setOpen(false)}
              >
                Øvelser
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

