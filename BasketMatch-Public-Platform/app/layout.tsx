import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "./components/Lang";
import { getLang } from "../lib/i18n-server";
export const metadata: Metadata = {
  title: "BasketMatch — Find your game",
  description: "Basketball və Padel oyunlarını tap, komanda qur və oyuna qoşul.",
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  const lang = getLang();
  return <html lang={lang}><body><LangProvider lang={lang}>{children}</LangProvider></body></html>;
}
