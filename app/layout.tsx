import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Kwarran Ampelgading",
    template: "%s | Kwarran Ampelgading",
  },
  description:
    "Website resmi Gerakan Pramuka Kwarran Ampelgading sebagai pusat informasi berita, agenda kegiatan, galeri, dan unduhan dokumen kepramukaan.",
  keywords: [
    "Kwarran Ampelgading",
    "Pramuka Ampelgading",
    "Gerakan Pramuka",
    "Kwarcab Malang",
    "Berita Pramuka",
    "Agenda Pramuka",
    "Kepramukaan",
  ],
  authors: [
    {
      name: "Kwarran Ampelgading",
    },
  ],
  creator: "Kwarran Ampelgading",
  publisher: "Kwarran Ampelgading",
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
  openGraph: {
    title: "Kwarran Ampelgading",
    description:
      "Bergerak bersama membangun generasi muda yang beriman, bertakwa, berakhlak mulia, disiplin, mandiri, dan siap mengabdi untuk masyarakat.",
    url: "https://kwarranampelgading.or.id",
    siteName: "Kwarran Ampelgading",
    images: [
      {
        url: "/logo.svg",
        width: 512,
        height: 512,
        alt: "Logo Kwarran Ampelgading",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kwarran Ampelgading",
    description: "Website resmi Gerakan Pramuka Kwarran Ampelgading.",
    images: ["/logo.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#302312] text-[#f6ead4]">{children}</body>
    </html>
  );
}
