import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About · Modern Podcast",
  description: "Learn about Modern Podcast and the team behind the show.",
};

export default function AboutPage() {
  return (
    <>
      <h1>About</h1>
      <p>
        Modern Podcast is a creator-first show sharing stories, tactics, and tools to help you make
        great audio content. We care about clarity, craft, and community.
      </p>

      <h2>Our Mission</h2>
      <p>Inspire and equip creators to ship consistently and delight listeners.</p>

      <h2>Contact</h2>
      <p>
        Have feedback or want to be a guest? Email{" "}
        <a href="mailto:hello@example.com">hello@example.com</a>.
      </p>
    </>
  );
}
