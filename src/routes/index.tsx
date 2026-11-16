import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/m1-site";
import { HomePage } from "@/components/m1-pages";
import { company, pageCopy } from "@/data/m1-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${company.name} | CNC Precision Machining` },
      { name: "description", content: pageCopy.home.description },
      { property: "og:title", content: `${company.name} | CNC Precision Machining` },
      { property: "og:description", content: pageCopy.home.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IndexPage,
});

function IndexPage() {
  return (
    <SiteLayout activePath="/">
      <HomePage />
    </SiteLayout>
  );
}
