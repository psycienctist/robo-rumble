import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Robo Rumble — Browser Battle Simulator" },
      {
        name: "description",
        content:
          "Watch AI robots fight in five distinct combat styles, with replays and a full diagnostic match log.",
      },
      { property: "og:title", content: "Robo Rumble — Browser Battle Simulator" },
      {
        property: "og:description",
        content:
          "Kung Fu, Wrestler, Boxer, Brawler and Martial Arts robots battle in a live canvas arena.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="h-screen w-screen bg-background">
      <iframe
        src="/robo-rumble.html"
        title="Robo Rumble battle simulator"
        className="h-full w-full border-0"
      />
    </div>
  );
}
