import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/m1-pages";
import { SiteLayout } from "@/components/m1-site";
import { pageCopy } from "@/data/m1-content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: pageCopy.contact.title },
      { name: "description", content: pageCopy.contact.description },
      { property: "og:title", content: pageCopy.contact.title },
      { property: "og:description", content: pageCopy.contact.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactRoutePage,
});

function ContactRoutePage() {
  return (
    <SiteLayout activePath="/contact">
      <ContactPage />
    </SiteLayout>
  );
}
