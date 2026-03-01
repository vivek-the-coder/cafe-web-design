import type { Metadata } from "next";
import { inter, poppins, satoshi } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Table at Splatter – Cafe & Restaurant",
  description:
    "The Table at Splatter is a cozy and welcoming spot in the heart of the city, offering a delightful selection of specialty coffees, fresh pastries, and wholesome meals.",
  openGraph: {
    title: "The Table at Splatter – Cafe & Restaurant",
    description:
      "Your perfect spot for coffee, pastries, and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${poppins.variable} ${satoshi.variable} antialiased`}
        style={{
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
