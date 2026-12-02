"use client";

import NextTopLoader from "nextjs-toploader";

export function TopLoader() {
  return (
    <NextTopLoader
      color="#14b8a6"
      initialPosition={0.08}
      crawlSpeed={200}
      height={3}
      crawl
      showSpinner={false}
      showForHashAnchor={false}
      easing="ease"
      speed={200}
      shadow="0 0 10px #14b8a6,0 0 5px #14b8a6"
    />
  );
}
