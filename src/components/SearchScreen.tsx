"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search as SearchIcon, Plus, Check } from "lucide-react";
import { usePreferences } from "@/components/Preferences";
import { trackShow } from "@/lib/track-show";
import { posterUrl } from "@/lib/utils";

type SearchResult = {
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  first_air_date: string | null;
  vote_average: number;
  tracked: boolean;
  status: string | null;
};

export function SearchScreen() {
  const [query, setQuery] = useState(() =>
    typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("q") ?? "" : "",
  );
  const [results, setResults] = useState<SearchResult[]>([]);
  const [requestQuery, setRequestQuery] = useState<string | null>(null);
  const [adding, setAdding] = useState<number | null>(null);
  const { language, t } = usePreferences();

  useEffect(() => {
    if (query.length < 2) return;
    const current = query;
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(current)}`);
        const data = await res.json();
        setResults(data.results ?? []);
      } catch {
        setResults([]);
      } finally {
        setRequestQuery(current);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, language]);

  const loading = query.length >= 2 && requestQuery !== query;
  const visibleResults = query.length < 2 || requestQuery !== query ? [] : results;
  const statusText = loading
    ? t("searching")
    : query.length >= 2
      ? t("searchResultsCount", { n: visibleResults.length })
      : "";

  async function addShow(tmdbId: number, inWatchlist = false) {
    setAdding(tmdbId);
    try {
      const saved = await trackShow(tmdbId, inWatchlist);
      if (!saved) return;
      setResults((prev) =>
        prev.map((r) =>
          r.id === tmdbId ? { ...r, tracked: true, status: inWatchlist ? "PLAN_TO_WATCH" : "WATCHING" } : r,
        ),
      );
    } catch {
    } finally {
      setAdding(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">{t("searchTitle")}</h1>
        <p className="mt-1 text-sm text-zinc-400">{t("searchSubtitle")}</p>
      </div>

      <search className="search-field-shell">
        <label htmlFor="show-search" className="sr-only">
          {t("searchShow")}
        </label>
        <SearchIcon className="search-field-icon" size={18} aria-hidden="true" />
        <input
          id="show-search"
          type="search"
          placeholder="Breaking Bad, The Office..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-field-input"
        />
      </search>

      <p role="status" className="text-sm text-zinc-500">
        {statusText}
      </p>

      <ul className="space-y-3">
        {visibleResults.map((show) => {
          const poster = posterUrl(show.poster_path, "w92");
          const titleId = `search-result-${show.id}`;
          return (
            <li
              key={show.id}
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-start"
            >
              <div className="flex min-w-0 flex-1 gap-4">
                <div className="relative h-24 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-900">
                  {poster ? (
                    <Image
                      src={poster}
                      alt={show.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 id={titleId} className="break-words font-semibold text-white">
                    <Link href={`/shows/${show.id}`} className="hover:text-accent">
                      {show.name}
                    </Link>
                  </h2>
                  {show.first_air_date && (
                    <p className="text-xs text-zinc-500">{show.first_air_date.slice(0, 4)}</p>
                  )}
                  <p className="mt-1 line-clamp-2 text-sm text-zinc-400">{show.overview}</p>
                </div>
              </div>
              <div className="flex shrink-0 flex-row gap-2 sm:flex-col">
                {show.tracked ? (
                  <Link
                    href={`/shows/${show.id}`}
                    aria-describedby={titleId}
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-400"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {t("inLibrary")}
                  </Link>
                ) : (
                  <>
                    <button
                      type="button"
                      aria-describedby={titleId}
                      disabled={adding === show.id}
                      onClick={() => addShow(show.id, false)}
                      className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-accent px-3.5 py-2 text-xs font-semibold text-accent-fg transition-transform hover:bg-accent-hover active:scale-[0.97] disabled:opacity-50 sm:flex-none"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      {t("add")}
                    </button>
                    <button
                      type="button"
                      aria-describedby={titleId}
                      disabled={adding === show.id}
                      onClick={() => addShow(show.id, true)}
                      className="inline-flex min-h-10 flex-1 items-center justify-center rounded-full border border-white/10 px-3.5 py-2 text-xs font-semibold text-zinc-400 transition-transform hover:bg-white/5 active:scale-[0.97] disabled:opacity-50 sm:flex-none"
                    >
                      {t("wantToWatch")}
                    </button>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
