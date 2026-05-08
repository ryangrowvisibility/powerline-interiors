import type { Metadata } from "next";
import { Anton, DM_Sans } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Powerline Interiors | Hamilton Painter — We Do the Jobs Others Won't",
  description:
    "Powerline Interiors serves Hamilton, Burlington, and Ancaster with interior and exterior painting, high-ceiling work, fence staining, soffit painting, and new construction. Owner Jonah takes on the challenging jobs other painters walk away from. 4.7 stars across 28 Google reviews.",
  openGraph: {
    title: "Powerline Interiors | Hamilton Painter",
    description:
      "Hamilton's painter who takes on the jobs others walk away from. Interior, exterior, new construction, high ceilings. Call Jonah today.",
    images: [
      "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHJw0vRRZ2ecZXhS0dhyUSDszhF5MZFYz92NWGyANF-vT7z14ps3_kjUjNEC1nKaGlur_OTPHYH1FPZtxESNw1G0zbZOJCVEoaE7xWJGR5GITirdJJm50tUL0KJXJyMwfMzZVc=w800-h600-k-no",
    ],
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
      className={`${anton.variable} ${dmSans.variable} antialiased`}
    >
      <body className="bg-white text-[var(--ink)]">{children}</body>
    </html>
  );
}
