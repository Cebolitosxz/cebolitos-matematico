"use client";

import Link from "next/link";
import { useTheme } from "./ThemeProvider";
import { Sun, Moon, Menu, X, BookOpen } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "/introducao", label: "Introdução" },
  { href: "/propriedades", label: "Propriedades" },
  { href: "/equacoes", label: "Equações" },
  { href: "/inequacoes", label: "Inequações" },
  { href: "/aplicacoes", label: "Aplicações" },
  { href: "/formulas", label: "Fórmulas" },
  { href: "/simulados", label: "Simulados" },
  { href: "/duvidas", label: "Dúvidas" },
];

export default function Header() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[var(--surface)] border-b border-[var(--border)] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-display font-900 text-lg shrink-0">
          <span className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center text-white text-lg font-black">
            C
          </span>
          <span className="hidden sm:block text-brand-700 dark:text-brand-400 font-extrabold leading-tight">
            CEBOLITOS<br />
            <span className="text-xs font-semibold text-[var(--muted)] tracking-wide">MATEMÁTICO IA</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 flex-wrap">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-[var(--muted)] hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/30 transition-all"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/sobre"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-[var(--muted)] hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
          >
            <BookOpen size={15} /> Sobre
          </Link>

          <button
            onClick={toggle}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--muted)] hover:bg-[var(--border)] transition-colors"
            aria-label="Alternar tema"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-[var(--muted)] hover:bg-[var(--border)] transition-colors"
            aria-label="Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 grid grid-cols-2 gap-1 animate-fade-in">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-[var(--muted)] hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/30 transition-all"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/sobre" onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm font-medium text-[var(--muted)] hover:text-brand-600 hover:bg-brand-50 transition-all">Sobre</Link>
        </div>
      )}
    </header>
  );
}
