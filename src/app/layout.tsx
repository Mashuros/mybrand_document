import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Duy Anh | Personal Website",
  description: "A personal website documenting projects, thoughts, learning, and interests.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
