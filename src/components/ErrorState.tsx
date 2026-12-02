"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Home } from "lucide-react";
import { usePreferences } from "@/components/Preferences";

type ErrorStateProps = {
  code?: string;
  title: string;
  description: string;
  action?: ReactNode;
};

export function ErrorState({ code, title, description, action }: ErrorStateProps) {
  const { t } = usePreferences();

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-12 text-center">
      <section className="signin-required-card w-full">
        {code ? (
          <p className="font-mono text-5xl font-black leading-none tracking-tight text-accent tabular-nums sm:text-6xl">
            {code}
          </p>
        ) : null}
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
          {title}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[var(--muted)]">
          {description}
        </p>
        <div className="signin-required-actions">
          {action}
          <Link href="/" className={action ? "signin-required-secondary" : "signin-required-primary"}>
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>{t("home")}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
