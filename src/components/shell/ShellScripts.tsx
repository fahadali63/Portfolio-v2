"use client";
import { useEffect } from "react";

/**
 * Small page behaviours:
 * - phones: [data-nav-toggle] opens the menu drawer; Close, Escape, a link, a tap outside or a swipe left closes it
 * - accordions in one [data-accordion] group close each other
 */
export function ShellScripts() {
  useEffect(() => {
    const root = document.documentElement;
    const phone = window.matchMedia("(max-width: 960px)");
    const isOpen = () => root.dataset.nav === "open";
    const setNav = (open: boolean, returnFocus = false) => {
      if (open === isOpen()) return;
      root.dataset.nav = open ? "open" : "closed";
      document.querySelectorAll("[data-nav-toggle]").forEach((b) => b.setAttribute("aria-expanded", String(open)));
      document.querySelectorAll<HTMLElement>(".app__main, .side__bar").forEach((el) => (el.inert = open));
      if (open) document.querySelector<HTMLElement>(".side__drawer-head [data-nav-close]")?.focus({ preventScroll: true });
      else if (returnFocus) document.querySelector<HTMLElement>("[data-nav-toggle]")?.focus({ preventScroll: true });
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("[data-nav-toggle]")) setNav(!isOpen());
      else if (!isOpen()) return;
      else if (t.closest("[data-nav-close]")) setNav(false, true);
      else if (t.closest(".side a, .side .search-widget") || !t.closest(".side")) setNav(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !isOpen()) return;
      setNav(false, true);
    };
    // Swipe left on the drawer (or the dimmed page) closes it
    let start: { x: number; y: number } | null = null;
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      start = isOpen() && e.touches.length === 1 && t ? { x: t.clientX, y: t.clientY } : null;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const t = e.changedTouches[0];
      if (!start || !t) return;
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      start = null;
      if (dx < -56 && Math.abs(dx) > Math.abs(dy) * 1.5) setNav(false, true);
    };
    const onWidth = () => !phone.matches && setNav(false);
    const onToggle = (e: Event) => {
      const d = e.target as HTMLDetailsElement;
      if (!(d instanceof HTMLDetailsElement) || !d.open) return;
      d.closest("[data-accordion]")
        ?.querySelectorAll<HTMLDetailsElement>("details[open]")
        .forEach((o) => o !== d && o.parentElement === d.parentElement && (o.open = false));
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    document.addEventListener("toggle", onToggle, true);
    document.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchend", onTouchEnd, { passive: true });
    phone.addEventListener("change", onWidth);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("toggle", onToggle, true);
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchend", onTouchEnd);
      phone.removeEventListener("change", onWidth);
    };
  }, []);
  return null;
}
