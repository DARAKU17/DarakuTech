import type { Metadata } from "next";
import { Geist, Geist_Mono, Nunito_Sans, Figtree } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";

const figtreeHeading = Figtree({subsets:['latin'],variable:'--font-heading'});

const nunitoSans = Nunito_Sans({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DarakuTech | Engineer the Impossible",
  description: "An independent creative engineering studio exploring AI, robotics, software, music, and visual design.",
  icons: [
    {
      rel: "icon",
      type: "image/svg+xml",
      url: "/daraku-logo.svg",
    },
    {
      rel: "apple-touch-icon",
      url: "/daraku-logo.svg",
    },
    {
      rel: "icon",
      type: "image/x-icon",
      url: "/favicon.ico",
      sizes: "any",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", nunitoSans.variable, figtreeHeading.variable)}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
