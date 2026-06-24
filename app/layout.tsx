import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manRope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VolleyLearn",
  description:
    "A learning playform for beginner volleyball players who want to learn about rotations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manRope.variable} h-full antialiased scrollbar-gutter-stable`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
