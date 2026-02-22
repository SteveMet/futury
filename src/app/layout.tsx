import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ThemeProvider from "@/lib/ThemeProvider";
import { SITE } from "@/lib/constants";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    images: [{ url: "/images/og-image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/images/og-image.png"],
  },
  icons: {
    icon: "/images/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme') || 'dark';
                  var el = document.documentElement;
                  el.classList.remove('dark', 'light');
                  el.classList.add(theme);
                  if (theme === 'light') {
                    var v = {
                      '--color-primary':'#FFFFFF','--color-secondary':'#F5F5F5',
                      '--color-surface':'#F0F0F0','--color-surface-elevated':'#FFFFFF',
                      '--color-accent':'#B08D5B','--color-accent-light':'#C8A97E',
                      '--color-muted':'#6B7280','--color-foreground':'#1A1A1A',
                      '--color-background':'#FAFAFA',
                      '--color-border':'rgba(0,0,0,0.1)',
                      '--color-border-subtle':'rgba(0,0,0,0.05)',
                      '--glass-bg':'rgba(255,255,255,0.8)',
                      '--glass-border':'rgba(0,0,0,0.08)',
                      '--glass-shadow':'0 1px 3px rgba(0,0,0,0.06),0 4px 16px rgba(0,0,0,0.04)',
                      '--glass-hover-bg':'rgba(255,255,255,0.95)',
                      '--glass-hover-border':'rgba(176,141,91,0.3)',
                      '--glass-hover-shadow':'0 2px 8px rgba(0,0,0,0.08),0 8px 24px rgba(0,0,0,0.06)',
                      '--overlay-nav':'rgba(255,255,255,0.85)',
                      '--overlay-mobile-menu':'rgba(255,255,255,0.97)'
                    };
                    for (var k in v) el.style.setProperty(k, v[k]);
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${playfair.variable} ${poppins.variable}`}>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
