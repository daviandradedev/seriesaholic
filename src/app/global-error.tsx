"use client";

import { useEffect } from "react";
import { translate } from "@/lib/copy";
import { readLanguageCookie } from "@/lib/preferences";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const language = readLanguageCookie(
    typeof document === "undefined"
      ? undefined
      : document.cookie
          .split("; ")
          .find((part) => part.startsWith("language="))
          ?.split("=")[1],
  ) ?? "pt";
  const t = (key: Parameters<typeof translate>[1]) => translate(language, key);

  return (
    <html
      lang={language === "pt" ? "pt-BR" : "en"}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0c0c0b] text-[#f4f4ef]">
        <title>{`${t("appUnavailable")} · SERIESAHOLIC`}</title>
        <main className="mx-auto flex min-h-full max-w-6xl flex-col items-center justify-center px-4 py-16 text-center">
          <p className="font-mono text-5xl font-black leading-none tracking-tight text-[#2dd4bf] tabular-nums sm:text-6xl">
            500
          </p>
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#f4f4ef] sm:text-3xl">
            {t("appUnavailable")}
          </h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-[#a1a09a]">
            {t("globalErrorBody")}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#2dd4bf] px-5 text-sm font-bold text-[#0c0c0b] hover:opacity-90"
            >
              {t("tryAgain")}
            </button>
            <button
              type="button"
              onClick={() => {
                window.location.assign("/");
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#252522] bg-[#181816] px-5 text-sm font-semibold text-[#f4f4ef] hover:opacity-90"
            >
              {t("home")}
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
