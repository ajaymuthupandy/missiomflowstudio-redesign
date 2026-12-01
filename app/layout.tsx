import type { Metadata } from "next";
import { Antic_Didone } from "next/font/google";
import "./globals.css";

const antic = Antic_Didone({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mission Flow Studio | Yoga & Pilates in Pererenan, Bali",
  description:
    "Yoga, Pilates and mindful movement in Pererenan, Bali. Find your practice, explore the timetable and make space for yourself.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={antic.className}>{children}</body>
    </html>
  );
}
