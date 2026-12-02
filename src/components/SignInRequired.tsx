"use client";

import Link from "next/link";
import { LogIn } from "lucide-react";
import { usePreferences } from "@/components/Preferences";
import { redirectToAuthLogin } from "@/lib/login-redirect";

export function SignInRequired() {
  const { t } = usePreferences();

  return (
    <section className="signin-required-card">
      <h1 className="signin-required-title">{t("signInRequiredTitle")}</h1>
      <p className="signin-required-body">{t("signInRequiredBody")}</p>
      <div className="signin-required-actions">
        <button
          type="button"
          onClick={redirectToAuthLogin}
          className="signin-required-primary"
        >
          <LogIn className="h-4 w-4" aria-hidden="true" />
          <span>{t("exploreLogin")}</span>
        </button>
        <Link href="/discover" className="signin-required-secondary">
          {t("discoverShows")}
        </Link>
      </div>
    </section>
  );
}
