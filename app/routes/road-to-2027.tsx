import { RoadTimeline } from "~/components/road-timeline";

export function meta() {
  const year = new Date().getFullYear() + 1;
  return [
    { title: `Road to ${year} · nye.today` },
    {
      name: "description",
      content: `Watch the world ring in ${year} timezone by timezone, live.`,
    },
  ];
}

export default function RoadTo2027Page() {
  return (
    <div className="h-dvh flex flex-col overflow-hidden lg:pl-0">
      <RoadTimeline />
    </div>
  );
}
