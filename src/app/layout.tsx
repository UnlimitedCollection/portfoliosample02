import type { Metadata } from "next";
import { Inter, Great_Vibes } from "next/font/google";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  weight: "400",
  variable: "--font-great-vibes",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://binjan.design"), // Replace with actual deployment URL
  title: {
    default: "Binjan | Visual & Product Designer",
    template: "%s | Binjan",
  },
  description: "Portfolio of Binjan, a product designer crafting digital experiences with focus on accessbility and user delight.",
  keywords: ["Product Designer", "UI/UX", "Web Design", "Portfolio", "Binjan"],
  authors: [{ name: "Binjan" }],
  openGraph: {
    title: "Binjan | Visual & Product Designer",
    description: "Portfolio of Binjan, a product designer crafting digital experiences with focus on accessbility and user delight.",
    url: "https://binjan.design",
    siteName: "Binjan Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Binjan | Visual & Product Designer",
    description: "Portfolio of Binjan, a product designer crafting digital experiences.",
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
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body
        className={`${inter.variable} ${greatVibes.variable} antialiased bg-mustard min-h-screen font-display flex items-center justify-center p-4 md:p-10`}
      >
        <div className="bg-cream w-full max-w-[1280px] min-h-[90vh] rounded-xl lg:rounded-xl shadow-2xl relative overflow-hidden flex flex-col">
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
