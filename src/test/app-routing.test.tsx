import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { mainNavigation } from "@/data/m1-content";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches all six M1 Precisions pages", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const paths = [
      "/",
      "/about",
      "/capabilities",
      "/machinery-quality",
      "/industries-applications",
      "/contact",
    ];

    for (const path of paths) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.fullPath).toBe(path);
    }
  });

  it("keeps the six requested main navigation labels mapped to existing pages", () => {
    expect(mainNavigation.map((item) => item.label)).toEqual([
      "Home",
      "About",
      "Capabilities",
      "Quality",
      "Industries",
      "Get a Quote",
    ]);
    expect(mainNavigation.map((item) => item.href)).toEqual([
      "/",
      "/about",
      "/capabilities",
      "/machinery-quality",
      "/industries-applications",
      "/contact",
    ]);
  });
});
