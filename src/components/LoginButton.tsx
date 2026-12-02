"use client";

import { redirectToAuthLogin } from "@/lib/login-redirect";
import { usePreferences } from "@/components/Preferences";

export function LoginButton() {
  const { t } = usePreferences();

  return (
    <button
      type="button"
      onClick={redirectToAuthLogin}
      className="header-nav-link cursor-pointer"
    >
      {t("login")}
    </button>
  );
}
