"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, Home, Import, Settings, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePreferences } from "@/components/Preferences";

const shortcuts = [
  { href: "/", label: "home", icon: Home },
  { href: "/discover", label: "discover", icon: Sparkles },
  { href: "/calendar", label: "calendar", icon: Calendar },
  { href: "/import", label: "import", icon: Import },
  { href: "/settings", label: "settings", icon: Settings },
] as const;

export function LibraryShortcuts({ className }: { className?: string }) {
  const pathname = usePathname();
  const { t } = usePreferences();

  return (
    <nav className={cn("library-nav", className)} aria-label={t("library")}>
      <div className="library-nav-pill">
        {shortcuts.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn("library-nav-link", active && "is-active")}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t(label)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
