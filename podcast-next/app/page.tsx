import { Metadata } from "next";
import { getSortedEpisodes } from "@/app/data/episodes";
import EpisodeCard from "@/app/components/EpisodeCard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Modern Podcast",
  description: "Listen to our latest episodes on podcasting, creativity, and audio production.",
};

export default function Home() {
  const allEpisodes = getSortedEpisodes();
  const featured = allEpisodes[0];
  const latest = allEpisodes.slice(0, 6);

  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <h1 id="hero-heading">Listen Smarter</h1>
        <p>Insights, stories, and practical tips for creators and listeners.</p>
      </section>

      <section aria-labelledby="featured-heading">
        <h2 id="featured-heading">Featured Episode</h2>
        {featured && <EpisodeCard episode={featured} featured={true} />}
      </section>

      <section aria-labelledby="latest-heading">
        <h2 id="latest-heading">Latest Episodes</h2>
        <div className="grid">
          {latest.map((ep) => (
            <EpisodeCard key={ep.id} episode={ep} />
          ))}
        </div>
        <p style={{ textAlign: "center" }}>
          <Link href="/episodes" className="button">
            Browse all episodes
          </Link>
        </p>
      </section>
    </>
  );
}
