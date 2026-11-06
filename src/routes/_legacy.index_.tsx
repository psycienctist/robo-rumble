import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_legacy/index_")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true });
  },
  head: () => ({
    meta: [
      { title: "Robo Rumble — Arena Entry" },
      { name: "description", content: "Enter the latest Robo Rumble team battle arena." },
      { property: "og:title", content: "Robo Rumble — Arena Entry" },
      { property: "og:description", content: "Enter the latest Robo Rumble team battle arena." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});