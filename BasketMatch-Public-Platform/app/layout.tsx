import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "BasketMatch — Find your game",
  description: "Basketball və Padel oyunlarını tap, komanda qur və oyuna qoşul.",
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="az"><body>{children}</body></html>;
}
