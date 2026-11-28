import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://risna.dev"),
  title: "Fathima Risna — Software Engineer & Full Stack Developer",
  description: "Computer Science Undergraduate at Uva Wellassa University of Sri Lanka. Passionate about building reliable web applications, mobile platforms, and AI-powered systems.",
  keywords: ["Fathima Risna", "Software Engineer", "Full Stack Developer", "Next.js", "React", "TypeScript", "Sri Lanka Developer", "Portfolio"],
  authors: [{ name: "Fathima Risna" }],
  openGraph: {
    title: "Fathima Risna — Software Engineer & Full Stack Developer",
    description: "Personal developer portfolio of Fathima Risna, featuring production-grade web applications, AI integrations, and mobile engineering.",
    url: "https://risna-portfolio.dev",
    siteName: "Fathima Risna Portfolio",
    images: [
      {
        url: "/images/portfolio-navy-ui.jpg",
        width: 1200,
        height: 630,
        alt: "Fathima Risna Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen bg-white text-[#09152B] antialiased selection:bg-[#065F46]/20 selection:text-[#065F46]">
        {children}
      </body>
    </html>
  );
}
