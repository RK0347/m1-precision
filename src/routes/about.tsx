import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/m1-pages";
import { SiteLayout } from "@/components/m1-site";
import { company, pageCopy } from "@/data/m1-content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: pageCopy.about.title },
      { name: "description", content: pageCopy.about.description },
      { property: "og:title", content: pageCopy.about.title },
      { property: "og:description", content: pageCopy.about.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutRoutePage,
});

function AboutRoutePage() {
  return (
    <SiteLayout activePath="/about">
      <AboutPage />
    </SiteLayout>
  );
}
