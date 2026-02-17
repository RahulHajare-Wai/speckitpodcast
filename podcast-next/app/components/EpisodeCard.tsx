import Link from "next/link";
import { Episode } from "@/app/data/episodes";

interface EpisodeCardProps {
  episode: Episode;
  featured?: boolean;
}

export default function EpisodeCard({ episode, featured = false }: EpisodeCardProps) {
  return (
    <article className="card">
      {episode.imageUrl && (
        <img src={episode.imageUrl} alt={`${episode.title} cover art`} className="cover" />
      )}
      <h3>
        <Link href={`/episodes/${episode.id}`}>
          #{episode.number} · {episode.title}
        </Link>
      </h3>
      <p className="muted">{formatDate(episode.date)} · {episode.duration}</p>
      <p>{episode.description}</p>
      {featured && (
        <p>
          <Link href={`/episodes/${episode.id}`} className="button">
            Listen Now
          </Link>
        </p>
      )}
    </article>
  );
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
