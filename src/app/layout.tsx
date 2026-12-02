import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers";
import { translate } from "@/lib/copy";
import { SessionKeepAlive } from "@/components/SessionKeepAlive";
import { NavBar } from "@/components/NavBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SkipLink } from "@/components/SkipLink";
import { PreferencesProvider } from "@/components/Preferences";
import { TopLoader } from "@/components/TopLoader";
import { VisitorBanner } from "@/components/VisitorBanner";
import { getCurrentUser } from "@/lib/api/auth";
import { readLanguageCookie, readThemeCookie } from "@/lib/preferences";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const language = readLanguageCookie(cookieStore.get("language")?.value) ?? "pt";
  return {
    title: { template: "%s · SERIESAHOLIC", default: "SERIESAHOLIC" },
    description: translate(language, "metaDescription"),
    manifest: "/manifest.json",
    icons: {
      icon: "/icon.png",
      apple: "/apple-icon.png",
    },
  };
}

export const viewport = {
  themeColor: "#0f766e",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();
  const cookieStore = await cookies();
  const initialTheme = readThemeCookie(cookieStore.get("theme")?.value);
  const initialLanguage = readLanguageCookie(cookieStore.get("language")?.value);

  return (
    <html
      lang={initialLanguage === "en" ? "en" : "pt-BR"}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased${initialTheme === "light" ? "" : " dark"}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-[#0a0a0f] text-zinc-100">
        <PreferencesProvider initialTheme={initialTheme} initialLanguage={initialLanguage}>
          <SkipLink />
          <TopLoader />
          {user ? <SessionKeepAlive /> : null}
          <NavBar
            user={
              user
                ? {
                    email: user.email,
                    name: user.name,
                    image: user.image,
                  }
                : null
            }
          />
          {!user ? <VisitorBanner /> : null}
          <main id="main-content" tabIndex={-1} className="site-main">
            {children}
          </main>
          <SiteFooter />
        </PreferencesProvider>
      </body>
    </html>
  );
}
