"use client";

import { AuthUserChip, type HeaderUser } from "@/components/AuthUserChip";
import { BrandWordmark } from "@/components/BrandWordmark";
import { CommandMenu } from "@/components/CommandMenu";
import { LoginButton } from "@/components/LoginButton";
import { LibraryShortcuts } from "@/components/LibraryShortcuts";
import { LanguageToggle, ThemeToggle, usePreferences } from "@/components/Preferences";
import { authClient } from "@/lib/auth-client";
import { redirectToAuthLogin } from "@/lib/login-redirect";
import { useCommandShortcutLabel } from "@daviandrade/ui";
import { CONTACT_URL, PORTFOLIO_URL } from "@/lib/site-links";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import {
  Calendar,
  Globe,
  Home,
  Import,
  LogIn,
  LogOut,
  Mail,
  Menu,
  Search,
  Settings,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

function trackHeaderHeight(node: HTMLElement | null) {
  if (!node || typeof ResizeObserver === "undefined") return;
  const root = document.documentElement;
  const observer = new ResizeObserver(() => {
    root.style.setProperty("--site-header-height", `${node.offsetHeight}px`);
  });
  observer.observe(node);
  return () => {
    observer.disconnect();
    root.style.removeProperty("--site-header-height");
  };
}

export function NavBar({ user }: { user: HeaderUser | null }) {
  const pathname = usePathname();
  const { theme, language, t } = usePreferences();
  const [commandOpen, setCommandOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const shortcutLabel = useCommandShortcutLabel();
  const light = theme === "light";

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const mobileLinks = [
    { href: "/", label: t("home"), icon: Home },
    { href: "/discover", label: t("discover"), icon: Sparkles },
    { href: "/calendar", label: t("calendar"), icon: Calendar },
    { href: "/import", label: t("import"), icon: Import },
  ];

  const userLabel = user?.name?.trim() || user?.email || "";

  return (
    <>
      <header ref={trackHeaderHeight} className="site-header">
        <div className="site-header-inner site-header-inner-app">
          <div className="site-header-row">
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`daviandrade.dev. ${t("opensInNewTab")}`}
              className="brand-lockup header-wordmark"
            >
              <BrandWordmark />
            </a>

            <Link href="/" className="project-brand">
              <span className="project-brand-initial">S</span>ERIESAHOLIC
            </Link>

            <div className="site-header-tools">
              <button
                type="button"
                className="command-trigger"
                onClick={() => {
                  setMenuOpen(false);
                  setCommandOpen(true);
                }}
                title={t("search")}
                aria-keyshortcuts="Meta+K Control+K"
              >
                <Search size={15} aria-hidden="true" />
                <span className="sr-only">{t("search")} </span>
                <kbd className="command-trigger-kbd">{shortcutLabel}</kbd>
              </button>

              <div
                className="preferences-bar site-header-desktop-controls"
                role="group"
                aria-label={t("preferences")}
              >
                <a
                  href={`${CONTACT_URL}?lang=${language}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t("contact")}. ${t("opensInNewTab")}`}
                  className="header-nav-link"
                >
                  {t("contact")}
                </a>
                <LanguageToggle />
                <ThemeToggle />
                {user ? <AuthUserChip user={user} /> : <LoginButton />}
              </div>

              <button
                type="button"
                className="mobile-menu-trigger"
                aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        <div className="site-header-shortcuts">
          <LibraryShortcuts />
        </div>
      </header>

      {menuOpen ? (
        <div
          className="liquid-glass-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="SERIESAHOLIC"
        >
          <button
            type="button"
            className="liquid-glass-backdrop"
            aria-label={t("closeMenu")}
            tabIndex={-1}
            onClick={() => setMenuOpen(false)}
          />
          <button
            type="button"
            className="liquid-glass-close"
            aria-label={t("closeMenu")}
            onClick={() => setMenuOpen(false)}
          >
            <X size={18} aria-hidden="true" />
          </button>

          <div className="liquid-glass-stack is-grid">
            <div
              className="liquid-glass-toggles-row"
              style={{ "--lg-i": 0 } as CSSProperties}
            >
              <LanguageToggle />
              <ThemeToggle />
            </div>

            <div className="liquid-glass-nav is-grid">
              <Link
                href="/settings"
                className={`liquid-glass-pill${pathname === "/settings" ? " is-accent" : ""}`}
                style={{ "--lg-i": 1 } as CSSProperties}
                onClick={() => setMenuOpen(false)}
              >
                <span className="liquid-glass-icon" aria-hidden="true">
                  <Settings size={15} />
                </span>
                <span className="liquid-glass-label">{t("settingsPage")}</span>
              </Link>

              <a
                href={`${CONTACT_URL}?lang=${language}`}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-pill"
                style={{ "--lg-i": 2 } as CSSProperties}
                onClick={() => setMenuOpen(false)}
              >
                <span className="liquid-glass-icon" aria-hidden="true">
                  <Mail size={15} />
                </span>
                <span className="liquid-glass-label">{t("contact")}</span>
                <span className="sr-only"> {t("opensInNewTab")}</span>
              </a>

              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-pill"
                style={{ "--lg-i": 3 } as CSSProperties}
                onClick={() => setMenuOpen(false)}
              >
                <span className="liquid-glass-icon" aria-hidden="true">
                  <Globe size={15} />
                </span>
                <span className="liquid-glass-label">daviandrade.dev</span>
                <span className="sr-only"> {t("opensInNewTab")}</span>
              </a>
            </div>

            {user ? (
              <div className="liquid-glass-pair liquid-glass-section-gap">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    window.location.assign("/api/auth/handoff");
                  }}
                  className="liquid-glass-pill"
                  style={{ "--lg-i": 4 } as CSSProperties}
                >
                  <span className="liquid-glass-icon" aria-hidden="true">
                    <User size={15} />
                  </span>
                  <span className="liquid-glass-label">{userLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    setMenuOpen(false);
                    await authClient.signOut();
                    window.location.reload();
                  }}
                  className="liquid-glass-pill"
                  style={{ "--lg-i": 5 } as CSSProperties}
                >
                  <span className="liquid-glass-icon" aria-hidden="true">
                    <LogOut size={15} />
                  </span>
                  <span className="liquid-glass-label">{t("signOut")}</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  redirectToAuthLogin();
                }}
                className="liquid-glass-pill is-accent liquid-glass-section-gap"
                style={{ "--lg-i": 4 } as CSSProperties}
              >
                <span className="liquid-glass-icon" aria-hidden="true">
                  <LogIn size={15} />
                </span>
                <span className="liquid-glass-label">{t("login")}</span>
              </button>
            )}
          </div>
        </div>
      ) : null}

      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} signedIn={Boolean(user)} />

      <nav
        aria-label={t("quickNav")}
        className={
          light
            ? "fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--border)] bg-[#f8f8f5]/95 backdrop-blur-xl md:hidden"
            : "fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--border)] bg-[#0c0c0b]/95 backdrop-blur-xl md:hidden"
        }
      >
        <div className="flex justify-around px-1 py-2">
          {mobileLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={cn(
                "flex min-h-11 min-w-0 flex-col items-center justify-center gap-0.5 px-1.5 py-1 text-[10px] transition-colors",
                pathname === href ? "font-bold text-accent" : "text-[var(--muted)]",
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
