import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ · Modern Podcast",
  description: "Frequently asked questions about Modern Podcast.",
};

export default function FAQPage() {
  return (
    <>
      <h1>Frequently Asked Questions</h1>

      <details style={{ marginBottom: "16px", padding: "12px", border: "1px solid #23252b", borderRadius: "8px" }}>
        <summary style={{ cursor: "pointer", fontWeight: "600" }}>
          How often do you publish new episodes?
        </summary>
        <p>We aim for a consistent cadence—typically every two weeks.</p>
      </details>

      <details style={{ marginBottom: "16px", padding: "12px", border: "1px solid #23252b", borderRadius: "8px" }}>
        <summary style={{ cursor: "pointer", fontWeight: "600" }}>
          Can I suggest a topic or guest?
        </summary>
        <p>
          Yes! Email <a href="mailto:hello@example.com">hello@example.com</a> with your idea.
        </p>
      </details>

      <details style={{ marginBottom: "16px", padding: "12px", border: "1px solid #23252b", borderRadius: "8px" }}>
        <summary style={{ cursor: "pointer", fontWeight: "600" }}>
          Where can I listen?
        </summary>
        <p>Right here on the site—we provide a simple player per episode.</p>
      </details>

      <details style={{ marginBottom: "16px", padding: "12px", border: "1px solid #23252b", borderRadius: "8px" }}>
        <summary style={{ cursor: "pointer", fontWeight: "600" }}>
          How long are episodes?
        </summary>
        <p>Episodes typically range from 18 to 43 minutes, depending on the topic and guest discussion.</p>
      </details>

      <details style={{ marginBottom: "16px", padding: "12px", border: "1px solid #23252b", borderRadius: "8px" }}>
        <summary style={{ cursor: "pointer", fontWeight: "600" }}>
          Do you have transcripts?
        </summary>
        <p>Transcripts are available for select episodes. Check the episode detail page for availability.</p>
      </details>
    </>
  );
}
