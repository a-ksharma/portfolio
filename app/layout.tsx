import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/sections/footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayush Kumar Sharma | AI/ML Engineer",
  description: "Portfolio of Ayush Kumar Sharma, AI/ML Engineer designing high-throughput agentic workflows, low-latency MCP servers, and robust machine learning pipelines.",
  metadataBase: new URL("https://github.com/a-ksharma"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://github.com/a-ksharma",
    title: "Ayush Kumar Sharma | AI/ML Engineer",
    description: "AI/ML Engineer designing high-throughput agentic workflows, low-latency MCP servers, and robust machine learning pipelines.",
    siteName: "Ayush Kumar Sharma Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Kumar Sharma | AI/ML Engineer",
    description: "AI/ML Engineer designing high-throughput agentic workflows, low-latency MCP servers, and robust machine learning pipelines.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 min-h-screen flex flex-col transition-colors duration-300 antialiased font-sans scroll-smooth">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
