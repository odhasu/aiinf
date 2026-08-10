import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: [
    {
      path: "../../public/sites/10sorlabs-com-87ca0661/root-8a5edab2/fonts/inter-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/sites/10sorlabs-com-87ca0661/root-8a5edab2/fonts/inter-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/sites/10sorlabs-com-87ca0661/root-8a5edab2/fonts/inter-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://10sorlabs.com"),
  title: "10sorlabs",
  description:
    "The #1 AI generation toolkit. 100% local and independent from paid platforms.",
  openGraph: {
    title: "10sorlabs",
    description:
      "The #1 AI generation toolkit. 100% local and independent from paid platforms.",
    images: [
      "/sites/10sorlabs-com-87ca0661/root-8a5edab2/images/og-logo.png",
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "10sorlabs",
    description:
      "The #1 AI generation toolkit. 100% local and independent from paid platforms.",
    images: [
      "/sites/10sorlabs-com-87ca0661/root-8a5edab2/images/og-logo.png",
    ],
  },
  icons: {
    icon: "/sites/10sorlabs-com-87ca0661/root-8a5edab2/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
