"use client";

import { LogIn } from "lucide-react";
import { useSyncExternalStore } from "react";
import { redirectToAuthLogin } from "@/lib/login-redirect";
import { ModalDialog } from "@/components/ModalDialog";
import { usePreferences } from "@/components/Preferences";

const DISMISS_KEY = "sah-explore-notice";
const DISMISS_EVENT = "sah-explore-notice";

function subscribeExploreNotice(onChange: () => void) {
  window.addEventListener(DISMISS_EVENT, onChange);
  return () => window.removeEventListener(DISMISS_EVENT, onChange);
}

export function ExplorePromptModal() {
  const { ready, t } = usePreferences();
  const dismissed = useSyncExternalStore(
    subscribeExploreNotice,
    () => sessionStorage.getItem(DISMISS_KEY) === "1",
    () => true,
  );
  const open = ready && !dismissed;

  function dismiss() {
    sessionStorage.setItem(DISMISS_KEY, "1");
    window.dispatchEvent(new Event(DISMISS_EVENT));
  }

  if (!open) return null;

  return (
    <ModalDialog
      labelledBy="explore-prompt-title"
      describedBy="explore-prompt-body"
      onClose={dismiss}
      className="max-w-lg"
    >
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
        {t("exploreEyebrow")}
      </p>
      <h2 id="explore-prompt-title" className="mt-2 text-xl font-extrabold tracking-tight">
        {t("exploreTitle")}
      </h2>
      <p id="explore-prompt-body" className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
        {t("exploreBody")}
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={redirectToAuthLogin}
          className="signin-required-primary"
        >
          <LogIn className="h-4 w-4" aria-hidden="true" />
          <span>{t("exploreLogin")}</span>
        </button>
        <button
          type="button"
          onClick={dismiss}
          className="signin-required-secondary"
        >
          {t("exploreContinue")}
        </button>
      </div>
    </ModalDialog>
  );
}
