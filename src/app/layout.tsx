import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavbarWrapper from "@/components/ui/NavbarWrapper";
import { Inter } from "next/font/google";
import { url } from "inspector";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:  "PT Aishy Health Calibration | Jasa Kalibrasi Alat Kesehatan Terpercaya di Indonesia ",
  description: "Layanan kalibrasi alat kesehatan untuk rumah sakit dan fasyankes di seluruh Indonesia. Melayani kalibrasi infusion pump, patient monitor, dan alat medis lainnya sesuai standar regulasi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" id="root" className={inter.variable}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NavbarWrapper />
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalBusiness",
              name: "PT Aishy Health Calibration",
              // url: "https://www.aishyhealthcalibration.com",
              // image: "https://www.aishyhealthcalibration.com/LOGO.png",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Kajhu, Kec. Baitussalam, Kabupaten Aceh Besar, Aceh",
                addressLocality: "Aceh Besar",
                addressCountry: "ID",
              },
              telephone: "+6282267016423",
            }),
          }}
        />
      </body>
    </html>
  );
}
