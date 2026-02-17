import { Metadata } from "next";
import { getSortedEpisodes } from "@/app/data/episodes";
import EpisodeCard from "@/app/components/EpisodeCard";

export const metadata: Metadata = {
  title: "Episodes · Modern Podcast",
  description: "Browse all episodes of the Modern Podcast.",
};

export default function EpisodesPage() {
  const episodes = getSortedEpisodes();

  return (
    <>
      <h1>All Episodes</h1>
      <div className="grid">
        {episodes.map((ep) => (
          <EpisodeCard key={ep.id} episode={ep} />
        ))}
      </div>
    </>
  );
}
