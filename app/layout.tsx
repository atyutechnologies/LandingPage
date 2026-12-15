import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATYU Technologies — Technology, built around you",
  description: "Software, AI, IoT and hardware solutions that connect the digital and physical world. Your vision. Our innovation. @ your service.",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
  openGraph: {
    title: "ATYU Technologies",
    description: "Technology, built around you.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
