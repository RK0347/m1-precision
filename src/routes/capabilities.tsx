import { createFileRoute } from "@tanstack/react-router";

import { CapabilitiesPage } from "@/components/m1-pages";
import { SiteLayout } from "@/components/m1-site";
import { pageCopy } from "@/data/m1-content";

export const Route = createFileRoute("/capabilities")({
  head: () => ({
    meta: [
      { title: pageCopy.capabilities.title },
      { name: "description", content: pageCopy.capabilities.description },
      { property: "og:title", content: pageCopy.capabilities.title },
      { property: "og:description", content: pageCopy.capabilities.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CapabilitiesRoutePage,
});

function CapabilitiesRoutePage() {
  return (
    <SiteLayout activePath="/capabilities">
      <CapabilitiesPage />
    </SiteLayout>
  );
}
