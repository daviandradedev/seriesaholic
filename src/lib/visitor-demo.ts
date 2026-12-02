import type { Language } from "@/lib/copy";
import { localIsoDay } from "@/lib/domain-logic";
import type { WatchQueue, WatchQueueShow } from "@/lib/watch-queue";

const NOW = "2026-04-01T12:00:00.000Z";

function demoShow(input: {
  id: string;
  tmdbId: number;
  title: string;
  titleEn: string;
  posterPath: string;
  status: WatchQueueShow["status"];
  watchedCount: number;
  totalEpisodes: number;
  unwatchedCount: number;
  recentUnwatchedCount?: number;
  tmdbStatus: string;
}): WatchQueueShow {
  const progress =
    input.totalEpisodes > 0
      ? Math.round((input.watchedCount / input.totalEpisodes) * 100)
      : 0;
  return {
    id: input.id,
    tmdbId: input.tmdbId,
    title: input.title,
    titleEn: input.titleEn,
    posterPath: input.posterPath,
    status: input.status,
    watchedCount: input.watchedCount,
    totalEpisodes: input.totalEpisodes,
    progress,
    unwatchedCount: input.unwatchedCount,
    recentUnwatchedCount: input.recentUnwatchedCount ?? 0,
    oldestUnwatchedAirDate: null,
    newestUnwatchedAirDate: null,
    tmdbStatus: input.tmdbStatus,
    href: `/shows/${input.tmdbId}`,
    updatedAt: NOW,
    createdAt: NOW,
  };
}

export function getVisitorDemoLibrary(): {
  stats: {
    totalShows: number;
    totalEpisodes: number;
    totalWatchMinutes: number;
  };
  queue: WatchQueue;
  recentlyAdded: WatchQueueShow[];
} {
  const watchNext: WatchQueueShow[] = [
    demoShow({
      id: "demo-severance",
      tmdbId: 95396,
      title: "Ruptura",
      titleEn: "Severance",
      posterPath: "/pPHpeI2X1qEd1CS1SeyrdhZ4qnT.jpg",
      status: "WATCHING",
      watchedCount: 14,
      totalEpisodes: 19,
      unwatchedCount: 5,
      recentUnwatchedCount: 2,
      tmdbStatus: "Returning Series",
    }),
    demoShow({
      id: "demo-tlou",
      tmdbId: 100088,
      title: "The Last of Us",
      titleEn: "The Last of Us",
      posterPath: "/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg",
      status: "WATCHING",
      watchedCount: 11,
      totalEpisodes: 16,
      unwatchedCount: 5,
      recentUnwatchedCount: 1,
      tmdbStatus: "Returning Series",
    }),
    demoShow({
      id: "demo-stranger-things",
      tmdbId: 66732,
      title: "Stranger Things",
      titleEn: "Stranger Things",
      posterPath: "/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
      status: "WATCHING",
      watchedCount: 30,
      totalEpisodes: 34,
      unwatchedCount: 4,
      tmdbStatus: "Returning Series",
    }),
  ];

  const backlog: WatchQueueShow[] = [
    demoShow({
      id: "demo-the-bear",
      tmdbId: 136315,
      title: "O Urso",
      titleEn: "The Bear",
      posterPath: "/sHFlbKS3WLqMnp9t2ghADIJFnuQ.jpg",
      status: "WATCHING",
      watchedCount: 22,
      totalEpisodes: 28,
      unwatchedCount: 6,
      tmdbStatus: "Returning Series",
    }),
  ];

  const upToDate: WatchQueueShow[] = [
    demoShow({
      id: "demo-hotd",
      tmdbId: 94997,
      title: "A Casa do Dragão",
      titleEn: "House of the Dragon",
      posterPath: "/7QMsOTMUswlwxJP0rTTZfmz2tX2.jpg",
      status: "WATCHING",
      watchedCount: 18,
      totalEpisodes: 18,
      unwatchedCount: 0,
      tmdbStatus: "Returning Series",
    }),
    demoShow({
      id: "demo-arcane",
      tmdbId: 94605,
      title: "Arcane",
      titleEn: "Arcane",
      posterPath: "/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg",
      status: "WATCHING",
      watchedCount: 18,
      totalEpisodes: 18,
      unwatchedCount: 0,
      tmdbStatus: "Ended",
    }),
  ];

  const notStarted: WatchQueueShow[] = [
    demoShow({
      id: "demo-dark",
      tmdbId: 70523,
      title: "Dark",
      titleEn: "Dark",
      posterPath: "/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg",
      status: "PLAN_TO_WATCH",
      watchedCount: 0,
      totalEpisodes: 26,
      unwatchedCount: 26,
      tmdbStatus: "Ended",
    }),
  ];

  const finished: WatchQueueShow[] = [
    demoShow({
      id: "demo-breaking-bad",
      tmdbId: 1396,
      title: "Breaking Bad",
      titleEn: "Breaking Bad",
      posterPath: "/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg",
      status: "COMPLETED",
      watchedCount: 62,
      totalEpisodes: 62,
      unwatchedCount: 0,
      tmdbStatus: "Ended",
    }),
    demoShow({
      id: "demo-got",
      tmdbId: 1399,
      title: "Game of Thrones",
      titleEn: "Game of Thrones",
      posterPath: "/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg",
      status: "COMPLETED",
      watchedCount: 73,
      totalEpisodes: 73,
      unwatchedCount: 0,
      tmdbStatus: "Ended",
    }),
  ];

  const all = [...watchNext, ...backlog, ...upToDate, ...notStarted, ...finished];
  const totalEpisodes = all.reduce((sum, show) => sum + show.watchedCount, 0);

  return {
    stats: {
      totalShows: all.length,
      totalEpisodes,
      totalWatchMinutes: totalEpisodes * 52,
    },
    queue: {
      watchNext,
      backlog,
      upToDate,
      notStarted,
      finished,
      dropped: [],
    },
    recentlyAdded: [...watchNext, ...notStarted],
  };
}

export type VisitorCalendarEntry = {
  tmdbId: number;
  showTitle: string;
  seasonNumber: number;
  episodeNumber: number;
  episodeName: string;
  airDate: string;
};

function offsetDay(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return localIsoDay(date);
}

export function getVisitorDemoCalendar(language: Language): VisitorCalendarEntry[] {
  const isPt = language === "pt";
  return [
    {
      tmdbId: 95396,
      showTitle: isPt ? "Ruptura" : "Severance",
      seasonNumber: 2,
      episodeNumber: 6,
      episodeName: isPt ? "Átila" : "Attila",
      airDate: offsetDay(2),
    },
    {
      tmdbId: 100088,
      showTitle: "The Last of Us",
      seasonNumber: 2,
      episodeNumber: 3,
      episodeName: isPt ? "O Caminho" : "The Path",
      airDate: offsetDay(5),
    },
    {
      tmdbId: 136315,
      showTitle: isPt ? "O Urso" : "The Bear",
      seasonNumber: 4,
      episodeNumber: 1,
      episodeName: isPt ? "Abertura" : "Opening Service",
      airDate: offsetDay(9),
    },
  ];
}
