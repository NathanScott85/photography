"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../logo";

const navLinkClass = "transition-colors hover:text-indigo-500 px-1";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const burgerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") setMenuOpen(false); }
    if (menuOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // focus management
    const to = window.setTimeout(() => {
      closeRef.current?.focus();
    }, 0);
    return () => { document.body.style.overflow = prev; window.clearTimeout(to); };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    // Return focus to the burger after closing
    window.setTimeout(() => burgerRef.current?.focus(), 0);
  };

  const isActive = (href: string) => {
    // Only treat exact path matches as active (ignore hashes like /#testimonials)
    if (href.includes("#")) return false;
    return pathname === href;
  };

  return (
    <>
      <nav className="hidden md:flex fixed top-0 left-0 w-full h-24 bg-white shadow z-40 items-center px-12">
        <div className="flex w-full items-center justify-between">
          <Link href="/" aria-label="Home" className="shrink-0">
            <Logo size="md" />
          </Link>
          <ul className="flex gap-16 font-display font-medium text-[1.125rem] tracking-wide text-gray-800">
            <li>
              <Link
                className={`${navLinkClass} ${isActive("/") ? "text-indigo-600" : ""}`}
                aria-current={isActive("/") ? "page" : undefined}
                href="/"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className={`${navLinkClass} ${isActive("/about") ? "text-indigo-600" : ""}`}
                aria-current={isActive("/about") ? "page" : undefined}
                href="/about"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                className={`${navLinkClass} ${isActive("/services") ? "text-indigo-600" : ""}`}
                aria-current={isActive("/services") ? "page" : undefined}
                href="/services"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                className={`${navLinkClass} ${isActive("/testimonials") ? "text-indigo-600" : ""}`}
                aria-current={isActive("/testimonials") ? "page" : undefined}
                href="/testimonials"
              >
                Testimonials
              </Link>
            </li>
            <li>
              <Link
                className={`${navLinkClass} ${isActive("/contact") ? "text-indigo-600" : ""}`}
                aria-current={isActive("/contact") ? "page" : undefined}
                href="/contact"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      <button
        className={`md:hidden fixed top-6 right-6 z-50 flex flex-col justify-center items-center w-12 h-12 bg-white rounded-full shadow-lg border border-gray-200 focus:outline-none cursor-pointer ${menuOpen ? 'opacity-0 pointer-events-none' : ''}`}
        aria-label="Menu"
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        onClick={() => setMenuOpen(o => !o)}
        ref={burgerRef}
      >
        <span className={`block w-7 h-1 bg-indigo-500 rounded transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
        <span className={`block w-7 h-1 bg-indigo-500 rounded my-1 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
        <span className={`block w-7 h-1 bg-indigo-500 rounded transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
      </button>
      {menuOpen && (
        <nav
          id="mobile-menu"
          className="md:hidden fixed inset-0 bg-white z-40 flex flex-col px-8 pt-4 pb-12 animate-slide-in-horizontal overflow-y-auto"
          style={{ animation: 'slideInHorizontal 0.25s' }}
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          ref={menuRef as any}
          onKeyDown={(e) => {
            if (e.key !== 'Tab') return;
            const container = menuRef.current as HTMLElement | null;
            if (!container) return;
            const focusable = container.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            );
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey) {
              if (document.activeElement === first) {
                e.preventDefault();
                (last as HTMLElement).focus();
              }
            } else {
              if (document.activeElement === last) {
                e.preventDefault();
                (first as HTMLElement).focus();
              }
            }
          }}
        >
          <div className="flex items-center justify-between">
            <Link href="/" aria-label="Home" onClick={closeMenu}>
              <Logo size="sm" />
            </Link>
            <button
              className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow border border-gray-200 text-3xl text-indigo-500 focus:outline-none"
              aria-label="Close menu"
              onClick={closeMenu}
              ref={closeRef}
            >
              &times;
            </button>
          </div>
      
          <ul className="flex flex-col gap-8 mt-4 font-display font-medium text-[1.75rem] leading-tight tracking-wide text-gray-800">
            <li>
              <Link
                className={`${navLinkClass} block ${isActive("/") ? "text-indigo-600" : ""}`}
                aria-current={isActive("/") ? "page" : undefined}
                href="/"
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className={`${navLinkClass} block ${isActive("/about") ? "text-indigo-600" : ""}`}
                aria-current={isActive("/about") ? "page" : undefined}
                href="/about"
                onClick={closeMenu}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                className={`${navLinkClass} block ${isActive("/services") ? "text-indigo-600" : ""}`}
                aria-current={isActive("/services") ? "page" : undefined}
                href="/services"
                onClick={closeMenu}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                className={`${navLinkClass} block ${isActive("/testimonials") ? "text-indigo-600" : ""}`}
                aria-current={isActive("/testimonials") ? "page" : undefined}
                href="/testimonials"
                onClick={closeMenu}
              >
                Testimonials
              </Link>
            </li>
            <li>
              <Link
                className={`${navLinkClass} block ${isActive("/contact") ? "text-indigo-600" : ""}`}
                aria-current={isActive("/contact") ? "page" : undefined}
                href="/contact"
                onClick={closeMenu}
              >
                Contact
              </Link>
            </li>
          </ul>
          <div className="mt-auto pt-10 text-sm text-gray-500">© {new Date().getFullYear()} Jane Doe Photography</div>
        </nav>
      )}
    </>
  );
}
