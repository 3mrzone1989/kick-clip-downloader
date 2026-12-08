import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KICK CLIP DOWNLOADER",
  description: "A simple Kick clip downloader. Paste a clip link to check availability."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}