import type { Metadata } from "next";
import { Inter, League_Gothic } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const leagueGothic = League_Gothic({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-league-gothic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Greedy Adventures — Find your kind of adventure",
  description:
    "Skydive around the world with vetted dropzones in Dubai, Pattaya, Mount Abu, and Pokhara. Plan and book your first jump with the Greedy Adventures AI assistant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${leagueGothic.variable}`}>
      <body className="min-h-screen bg-white text-[#111111] antialiased">
        {children}
      </body>
    </html>
  );
}
