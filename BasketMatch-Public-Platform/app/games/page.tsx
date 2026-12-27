import type { Metadata } from "next";
import Header from "../components/Header";
import GameBoard from "./GameBoard";

export const metadata: Metadata = { title: "Oyun elanları — BasketMatch" };

export default function Games() {
  return <main className="shell">
    <Header />
    <section className="venues"><div className="eyebrow">MATCHES</div><h2>Oyun elanları</h2><GameBoard /></section>
  </main>;
}
