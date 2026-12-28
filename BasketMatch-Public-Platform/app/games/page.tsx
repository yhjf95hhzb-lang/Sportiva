import { getT } from "../../lib/i18n-server";
import type { Metadata } from "next";
import Header from "../components/Header";
import GameBoard from "./GameBoard";

export const metadata: Metadata = { title: "Oyun elanları — BasketMatch" };

export default function Games() {
  const t = getT();
  return <main className="shell">
    <Header />
    <section className="venues"><div className="eyebrow">{t("OYUNLAR")}</div><h2>{t("Oyun elanları")}</h2><GameBoard /></section>
  </main>;
}
