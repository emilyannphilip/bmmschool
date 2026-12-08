import type { Metadata } from "next";
import "@fontsource-variable/playfair-display/wght.css";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "@fontsource/noto-sans-malayalam/malayalam-400.css";
import "./globals.css";
import "./site.css";
import "./inner.css";
import "./interactions.css";
import { BackToTop } from "@/components/school-interactions";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: { default: "BMM School, Pampady | Rooted in Values", template: "%s | BMM School, Pampady" },
  description: "Explore BMM English Medium Senior Secondary School in Pampady, including academics, admissions, campus life and parent resources.",
  icons: { icon: "/media/crest.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        <main id="main-content" tabIndex={-1}>{children}<BackToTop /></main>
        <Footer />
      </body>
    </html>
  );
}
