import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import "./globals.css";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Targo Logistics",
  description: "Swift and Simple Transport",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${rubik.variable} antialiased h-full`}
    >
      <body className="flex flex-col min-h-full font-sans bg-black text-white">
        {children}
      </body>
    </html>
  );
}
