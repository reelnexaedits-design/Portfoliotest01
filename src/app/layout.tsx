import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Toaster } from "sonner";
import { AuthProvider } from "@/components/layout/AuthProvider";

export const metadata: Metadata = {
  title: {
    default: "Alex Rivera — Brand & UI/UX Designer",
    template: "%s | Alex Rivera",
  },
  description:
    "Award-winning Brand & UI/UX Designer crafting seamless digital experiences that connect and convert. Based globally, designing for the world.",
  keywords: ["UI/UX Designer", "Brand Designer", "Portfolio", "Web Design", "Digital Design"],
  authors: [{ name: "Alex Rivera" }],
  creator: "Alex Rivera",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://alexrivera.design",
    title: "Alex Rivera — Brand & UI/UX Designer",
    description: "Award-winning Brand & UI/UX Designer crafting seamless digital experiences.",
    siteName: "Alex Rivera Design",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Rivera — Brand & UI/UX Designer",
    description: "Award-winning Brand & UI/UX Designer.",
    creator: "@alexrivera",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  metadataBase: new URL("https://alexrivera.design"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=satoshi@300,400,500,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#080808] text-white font-body antialiased overflow-x-hidden">
        <AuthProvider>
          <SmoothScrollProvider>
            <CustomCursor />
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: "#141414",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#fff",
                },
              }}
            />
          </SmoothScrollProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
