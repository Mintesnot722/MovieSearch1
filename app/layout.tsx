import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { FavoritesProvider } from "./context/favoriteContext";
export const metadata: Metadata = {
  title: "MovieSearch",
  description: "Search and browse movies",
};
const inter = Inter({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <FavoritesProvider>{children}</FavoritesProvider>
      </body>
    </html>
  );
}
