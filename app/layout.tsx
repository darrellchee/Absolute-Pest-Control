import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://absolutepestcontrol-sydney.com"),
  title: "Absolute Pest Control | Fast, Safe Pest Control Across Sydney",
  description:
    "Absolute Pest Control provides reliable pest management services in Sydney, including termite inspections, general pest control, rodent solutions, and safe treatment options for homes and businesses.",
  openGraph: {
    title: "Absolute Pest Control | Sydney Pest Specialists",
    description:
      "Fast, safe pest control across Sydney with same-week bookings, licensed technicians, and upfront pricing.",
    type: "website",
    locale: "en_AU",
    siteName: "Absolute Pest Control",
    url: "https://absolutepestcontrol-sydney.com",
    images: [
      {
        url: "https://images.pexels.com/photos/35303785/pexels-photo-35303785.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 900,
        alt: "Pest control technician servicing a residential property in Sydney",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU">
      <body className={`${inter.variable} ${manrope.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
