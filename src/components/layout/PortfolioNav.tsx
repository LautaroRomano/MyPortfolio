"use client";

import { useCallback, useEffect, useState } from "react";
import type { NavItem } from "@/types/portfolio";

type Theme = "dark" | "light";

const STORAGE_KEY = "portfolio-theme";

function readStoredTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const v = window.localStorage.getItem(STORAGE_KEY);
  return v === "light" ? "light" : "dark";
}

type PortfolioNavProps = {
  items: NavItem[];
  brand: string;
};

export function PortfolioNav({ items, brand }: PortfolioNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    setTheme(readStoredTheme());
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const onNav = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) setActiveId(detail);
    };
    window.addEventListener("portfolio:set-active-nav", onNav as EventListener);
    return () =>
      window.removeEventListener(
        "portfolio:set-active-nav",
        onNav as EventListener,
      );
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <nav className="nav-site" aria-label="Main navigation">
        <div className="nav-site-inner">
          <a href="#home" className="nav-brand" aria-label={`${brand} — inicio`}>
            {brand.split(" ")[0]} {brand.split(" ")[1]}
          </a>
          <div className="nav-links">
            {items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                data-section={item.id}
                className={activeId === item.id ? "nav-active" : undefined}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label="Cambiar tema claro u oscuro"
              title="Tema"
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
            <a href="#contact" className="nav-cta">
              Contact Me
            </a>
          </div>
          <button
            type="button"
            className="nav-toggle"
            aria-label="Abrir menú"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span aria-hidden />
            <span aria-hidden />
            <span aria-hidden />
          </button>
        </div>
      </nav>
      <div
        id="mobile-menu"
        className={`mobile-menu${mobileOpen ? " open" : ""}`}
        role="dialog"
        aria-label="Navegación móvil"
      >
        {items.map((item) => (
          <a key={item.id} href={item.href} onClick={closeMobile}>
            {item.label}
          </a>
        ))}
        <a href="#contact" onClick={closeMobile} style={{ color: "#38bdf8", fontWeight: 700 }}>
          Contact Me
        </a>
      </div>
    </>
  );
}
