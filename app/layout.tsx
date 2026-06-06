import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Product Discovery Guide",
  description: "An interactive, adaptive guide to learning product discovery — from first principles to advanced practice.",
  openGraph: {
    title: "Product Discovery Guide",
    description: "Learn product discovery at your own level. Interactive modules, quizzes, and real frameworks.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the beforeInteractive script below mutates the
    // class attribute before React hydrates, so the server/client class may
    // differ. That mismatch is intentional — suppress the warning.
    <html lang="en" suppressHydrationWarning className="h-full">
      <body className="min-h-full antialiased">
        <ThemeProvider>{children}</ThemeProvider>
        {/* Runs before any page JS — sets the correct class with zero flash */}
        <Script id="theme-init" strategy="beforeInteractive">{`
          try {
            var t = localStorage.getItem('pd_theme') || 'dark';
            document.documentElement.classList.toggle('dark', t === 'dark');
          } catch(e) {
            document.documentElement.classList.add('dark');
          }
        `}</Script>
      </body>
    </html>
  );
}
