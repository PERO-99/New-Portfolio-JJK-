import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://manjeet.live"),
  title: "Manjeet Kumar | AI & Full-Stack Developer | Hackathon Winner",
  description:
    "Explore Manjeet Kumar's portfolio featuring autonomous AI agents, multi-agent systems, disaster intelligence, adaptive web intelligence, full-stack applications and hackathon achievements.",
  keywords: [
    "Manjeet Kumar",
    "AI & Full-Stack Developer",
    "Agentic AI",
    "Multi-Agent Systems",
    "Next.js Developer",
    "SETU Disaster AI",
    "ARACHNE 2.0",
    "PromptWars Winner",
    "Hack2Skill Winner",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://manjeet.live",
    title: "Manjeet Kumar | AI & Full-Stack Developer | Hackathon Winner",
    description:
      "Autonomous AI agents, multi-agent systems, disaster intelligence, adaptive web intelligence, and full-stack engineering by Manjeet Kumar.",
    images: ["/backgrounds/unlimited-void.webp"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="image"
          href="/backgrounds/unlimited-void.webp"
          media="(min-width: 801px)"
        />
        <link
          rel="preload"
          as="image"
          href="/backgrounds/unlimited-void-mobile.webp"
          media="(max-width: 800px)"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
