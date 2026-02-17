import type { Metadata } from "next";
import "./globals.css";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Modern Podcast",
  description: "A sleek, modern podcast with featured episodes and insights.",
  metadataBase: new URL("https://podcast.example.com"),
  openGraph: {
    title: "Modern Podcast",
    description: "A sleek, modern podcast with featured episodes and insights.",
    url: "/",
    type: "website",
    images: [
      {
        url: "/assets/cover-20.svg",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
