"use client";

import { Command } from "cmdk";
import {
  ArrowUpRight,
  Calendar,
  Globe,
  Home,
  Import,
  LogIn,
  LogOut,
  Mail,
  Moon,
  Search,
  Settings,
  Sparkles,
  Sun,
  Tv,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { usePreferences } from "@/components/Preferences";
import { authClient } from "@/lib/auth-client";
import { redirectToAuthLogin } from "@/lib/login-redirect";
import { CONTACT_URL } from "@/lib/site-links";

type CommandShow = {
  id: number;
  name: string;
  first_air_date: string | null;
};

type CommandMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  signedIn: boolean;
};

export function CommandMenu({ open, onOpenChange, signedIn }: CommandMenuProps) {
  const router = useRouter();
  const { language, toggleLanguage, theme, toggleTheme, t } = usePreferences();
  const [query, setQuery] = useState("");
  const [shows, setShows] = useState<CommandShow[]>([]);
  const [loadedQuery, setLoadedQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenChange, open]);

  useEffect(() => {
    if (!open || query.trim().length < 2) return;
    const current = query.trim();
    const controller = new AbortController();
    const timer = setTimeout(() => {
      void fetch(`/api/search?q=${encodeURIComponent(current)}`, {
        signal: controller.signal,
      })
        .then((res) => res.json())
        .then((data: { results?: CommandShow[] }) => {
          setShows((data.results ?? []).slice(0, 5));
          setLoadedQuery(current);
        })
        .catch(() => {});
    }, 220);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [open, query]);

  const visibleShows =
    query.trim().length >= 2 && loadedQuery === query.trim() ? shows : [];

  const go = useCallback(
    (href: string) => {
      onOpenChange(false);
      setQuery("");
      router.push(href);
    },
    [onOpenChange, router],
  );

  const run = useCallback(
    (action: () => void) => {
      onOpenChange(false);
      action();
    },
    [onOpenChange],
  );

  const routes = [
    { href: "/", label: t("home"), icon: Home },
    { href: "/discover", label: t("discover"), icon: Sparkles },
    { href: "/calendar", label: t("calendar"), icon: Calendar },
    { href: "/import", label: t("import"), icon: Import },
    { href: "/settings", label: t("settingsPage"), icon: Settings },
  ];

  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      label={t("commandLabel")}
      className="cmdk-dialog"
      overlayClassName="cmdk-overlay"
      contentClassName="cmdk-content"
    >
      <div className="cmdk-input-row">
        <Search size={16} className="cmdk-search-icon" aria-hidden="true" />
        <Command.Input
          className="cmdk-input"
          value={query}
          onValueChange={setQuery}
          placeholder={t("commandPlaceholder")}
        />
        <kbd className="cmdk-kbd">ESC</kbd>
      </div>

      <Command.List className="cmdk-list">
        <Command.Empty className="cmdk-empty">{t("commandEmpty")}</Command.Empty>

        {visibleShows.length > 0 ? (
          <Command.Group heading={t("commandGroupShows")} className="cmdk-group">
            {visibleShows.map((show) => (
              <Command.Item
                key={show.id}
                value={`show ${show.name}`}
                onSelect={() => go(`/shows/${show.id}`)}
                className="cmdk-item"
              >
                <Tv size={15} aria-hidden="true" />
                <span>{show.name}</span>
                {show.first_air_date ? (
                  <span className="cmdk-hint">{show.first_air_date.slice(0, 4)}</span>
                ) : null}
              </Command.Item>
            ))}
          </Command.Group>
        ) : null}

        {query.trim().length >= 2 ? (
          <Command.Group heading={t("search")} className="cmdk-group">
            <Command.Item
              value={`full search ${query}`}
              onSelect={() => go(`/search?q=${encodeURIComponent(query.trim())}`)}
              className="cmdk-item"
            >
              <Search size={15} aria-hidden="true" />
              <span>{t("commandOpenFullSearch", { q: query.trim() })}</span>
            </Command.Item>
          </Command.Group>
        ) : null}

        <Command.Group heading={t("commandGroupNavigation")} className="cmdk-group">
          {routes.map(({ href, label, icon: Icon }) => (
            <Command.Item
              key={href}
              value={`route ${label} ${href}`}
              onSelect={() => go(href)}
              className="cmdk-item"
            >
              <Icon size={15} aria-hidden="true" />
              <span>{label}</span>
              <span className="cmdk-hint">{href}</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading={t("commandGroupActions")} className="cmdk-group">
          <Command.Item
            value={t("commandToggleTheme")}
            onSelect={() => run(toggleTheme)}
            className="cmdk-item"
          >
            {theme === "dark" ? (
              <Sun size={15} aria-hidden="true" />
            ) : (
              <Moon size={15} aria-hidden="true" />
            )}
            <span>{t("commandToggleTheme")}</span>
          </Command.Item>

          <Command.Item
            value={t("commandToggleLanguage")}
            onSelect={() => run(toggleLanguage)}
            className="cmdk-item"
          >
            <Globe size={15} aria-hidden="true" />
            <span>{t("commandToggleLanguage")}</span>
            <span className="cmdk-hint">{language === "pt" ? "EN" : "PT"}</span>
          </Command.Item>

          <Command.Item
            value={t("contact")}
            onSelect={() =>
              run(() => {
                window.open(`${CONTACT_URL}?lang=${language}`, "_blank", "noopener,noreferrer");
              })
            }
            className="cmdk-item"
          >
            <Mail size={15} aria-hidden="true" />
            <span>{t("contact")}</span>
            <ArrowUpRight size={14} className="cmdk-trailing" aria-hidden="true" />
          </Command.Item>

          {signedIn ? (
            <Command.Item
              value={t("signOut")}
              onSelect={() =>
                run(() => {
                  void authClient.signOut().then(() => window.location.reload());
                })
              }
              className="cmdk-item"
            >
              <LogOut size={15} aria-hidden="true" />
              <span>{t("signOut")}</span>
            </Command.Item>
          ) : (
            <Command.Item
              value={t("login")}
              onSelect={() => run(redirectToAuthLogin)}
              className="cmdk-item"
            >
              <LogIn size={15} aria-hidden="true" />
              <span>{t("login")}</span>
            </Command.Item>
          )}
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
