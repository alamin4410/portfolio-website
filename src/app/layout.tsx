import type { Metadata } from "next";
import { Geist, Geist_Mono, Hind_Siliguri, Kanit, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ViewportPreview } from "@/components/ViewportPreview";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const kanit = Kanit({
  variable: "--font-kanit",
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-editorial-serif",
  weight: ["600", "700", "800"],
  subsets: ["latin"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  weight: ["400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
});

export const metadata: Metadata = {
  title: "Al-Amin — Full-Stack Developer & Design Engineer",
  description:
    "Crafting fast, high-converting web products, AI workflows, and refined user interfaces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${kanit.variable} ${playfair.variable} ${hindSiliguri.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-[var(--bg)] text-[var(--fg)] font-sans selection:bg-[var(--accent-soft)] selection:text-[var(--accent)]">
        <ThemeProvider>
          <ViewportPreview>{children}</ViewportPreview>
        </ThemeProvider>
      </body>
    </html>
  );
}
