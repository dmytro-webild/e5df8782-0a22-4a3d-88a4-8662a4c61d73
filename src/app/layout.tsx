import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'ST Roofing & Construction LLC | Expert Roofing & Building Services',
  description: 'Trusted roofing and construction services for homes and businesses. Quality craftsmanship, transparent pricing, and guaranteed results.',
  keywords: ["roofing, construction, roof repair, roof replacement, commercial roofing, residential roofing, general contractor, building services, contractor, home improvement"],
  openGraph: {
    "title": "ST Roofing & Construction LLC | Expert Roofing & Building Services",
    "description": "Trusted roofing and construction services for homes and businesses. Quality craftsmanship, transparent pricing, and guaranteed results.",
    "url": "https://www.stroofingconstruction.com",
    "siteName": "ST Roofing & Construction LLC",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/modern-house-architecture-navy-roof-wooden-soffit-blue-sky_626616-509.jpg",
        "alt": "Professional roofer working on a residential roof"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "ST Roofing & Construction LLC | Expert Roofing & Building Services",
    "description": "Trusted roofing and construction services for homes and businesses. Quality craftsmanship, transparent pricing, and guaranteed results.",
    "images": [
      "http://img.b2bpic.net/free-photo/modern-house-architecture-navy-roof-wooden-soffit-blue-sky_626616-509.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
