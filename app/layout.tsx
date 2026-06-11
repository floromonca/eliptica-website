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

export const metadata = {
  metadataBase: new URL("https://www.eliptica.co"),
  title: "Elíptica Networks S.A.S. | Servicios técnicos para empresas",
  description:
    "Mantenimiento e integración de sistemas tecnológicos para empresas en Colombia: control de acceso, CCTV, redes, soporte TI, detección de incendios y reportes técnicos.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Elíptica Networks S.A.S. | Servicios técnicos para empresas",
    description:
      "Mantenimiento e integración de sistemas tecnológicos para empresas en Colombia.",
    images: ["/og-image.png"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
