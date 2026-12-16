import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATYU Technologies — Technology, built around you",
  description: "Software, AI, IoT and hardware solutions that connect the digital and physical world. Your vision. Our innovation. @ your service.",
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }]
  },
  openGraph: {
    title: "ATYU Technologies",
    description: "Technology, built around you.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
