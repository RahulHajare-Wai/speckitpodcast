import { Metadata } from "next";
import { episodes, getEpisodeById } from "@/app/data/episodes";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return episodes.map((ep) => ({
    id: ep.id.toString(),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const episode = getEpisodeById(Number(params.id));

  if (!episode) {
    return { title: "Episode not found" };
  }

  return {
    title: `#${episode.number} · ${episode.title} · Modern Podcast`,
    description: episode.description,
    openGraph: {
      title: `#${episode.number} · ${episode.title}`,
      description: episode.description,
      type: "article",
      url: `/episodes/${episode.id}`,
      images: [{ url: episode.imageUrl }],
    },
  };
}

export default function EpisodeDetailPage({ params }: { params: { id: string } }) {
  const episode = getEpisodeById(Number(params.id));

  if (!episode) {
    notFound();
  }

  return (
    <>
      <article className="episode-detail">
        <header>
          <h1>
            #{episode.number} · {episode.title}
          </h1>
          <p className="muted">
            {formatDate(episode.date)} · {episode.duration}
          </p>
        </header>

        {episode.imageUrl && (
          <img
            src={episode.imageUrl}
            alt={`${episode.title} cover art`}
            className="cover"
            style={{ marginTop: "20px" }}
          />
        )}

        <p style={{ marginTop: "20px" }}>{episode.description}</p>

        {episode.audioUrl ? (
          <div className="audio">
            <audio controls preload="none" src={episode.audioUrl}>
              Your browser does not support the audio element.
            </audio>
          </div>
        ) : (
          <div className="audio muted">
            Audio preview not available for this mocked episode.
          </div>
        )}

        {episode.tags.length > 0 && (
          <p style={{ marginTop: "20px" }}>
            <strong>Tags:</strong> {episode.tags.join(", ")}
          </p>
        )}

        <p style={{ marginTop: "20px" }}>
          <Link href="/episodes">← Back to all episodes</Link>
        </p>
      </article>
    </>
  );
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
