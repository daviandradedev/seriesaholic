"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/ErrorState";
import { usePreferences } from "@/components/Preferences";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = usePreferences();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorState
      code="500"
      title={t("errorTitle")}
      description={t("errorBody")}
      action={
        <button
          type="button"
          onClick={reset}
          className="signin-required-primary"
        >
          {t("tryAgain")}
        </button>
      }
    />
  );
}
