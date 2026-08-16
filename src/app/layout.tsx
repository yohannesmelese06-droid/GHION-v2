import type { Metadata } from "next";
import "./globals.css";
import { AppChrome } from "./components/AppChrome";

export const metadata: Metadata = {
  title: {
    default: "Ghion Hotel — The Garden Palace of Addis Ababa",
    template: "%s — Ghion Hotel, Addis Ababa",
  },
  description:
    "Ghion Hotel is the Garden Palace of Addis Ababa — imperial heritage, gardens, Ethiopian hospitality, coffee ceremony and accommodation.",
  metadataBase: new URL("https://royal-ghion-chronicles.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-black">
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
