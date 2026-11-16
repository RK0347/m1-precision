import { createFileRoute } from "@tanstack/react-router";

import { IndustriesPage } from "@/components/m1-pages";
import { SiteLayout } from "@/components/m1-site";
import { pageCopy } from "@/data/m1-content";

export const Route = createFileRoute("/industries-applications")({
  head: () => ({
    meta: [
      { title: pageCopy.industries.title },
      { name: "description", content: pageCopy.industries.description },
      { property: "og:title", content: pageCopy.industries.title },
      { property: "og:description", content: pageCopy.industries.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IndustriesRoutePage,
});

function IndustriesRoutePage() {
  return (
    <SiteLayout activePath="/industries-applications">
      <IndustriesPage />
    </SiteLayout>
  );
}
