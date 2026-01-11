import type React from "react";
import "@/app/globals.css";
import { Inter } from "next/font/google";
import { BlackHeader } from "@/components/header";
import { BlackFooter } from "@/components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "CYRA",
  description:
    "India's Top 1% Most Powerful Deals Aren't Loud. They're Silent, Certain & Secure.",
  generator: "v0.dev",
  icons: { icon: "/media/cyra-logo.png" },
  openGraph: {
    title: "CYRA",
    description:
      "India's Top 1% Most Powerful Deals Aren't Loud. They're Silent, Certain and Secure.",
    url: "",
    siteName: "CYRA",
    images: [
      {
        url: "/media/cyra-logo.png",
        width: 1600,
        height: 400,
        alt: "CYRA Image",
      },
    ],
    type: "website",
  },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
          <BlackHeader />
            <main>{children}</main>
          <BlackFooter />
      </body>
    </html>
  );
}
