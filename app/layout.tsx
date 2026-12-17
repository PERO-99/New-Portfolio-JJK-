import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";
export const metadata = {
  metadataBase: new URL("https://manjeet.live"),
  title: "Manjeet Kumar — AI & Full-Stack Developer | The Six Eyes",
  description:
    "Explore Manjeet Kumar’s AI applications, web projects and hackathon work at Rungta International Skills University.",
  alternates: { canonical: "/" },
  openGraph: { images: ["/shrine.webp"] },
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
