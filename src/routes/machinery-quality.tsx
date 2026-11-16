import { createFileRoute } from "@tanstack/react-router";

import { MachineryQualityPage } from "@/components/m1-pages";
import { SiteLayout } from "@/components/m1-site";
import { pageCopy } from "@/data/m1-content";

export const Route = createFileRoute("/machinery-quality")({
  head: () => ({
    meta: [
      { title: pageCopy.machinery.title },
      { name: "description", content: pageCopy.machinery.description },
      { property: "og:title", content: pageCopy.machinery.title },
      { property: "og:description", content: pageCopy.machinery.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MachineryQualityRoutePage,
});

function MachineryQualityRoutePage() {
  return (
    <SiteLayout activePath="/machinery-quality">
      <MachineryQualityPage />
    </SiteLayout>
  );
}
