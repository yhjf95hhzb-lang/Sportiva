import type { Metadata } from "next";
import Header from "../components/Header";
import VenueGrid from "../components/VenueGrid";

export const metadata: Metadata = { title: "Padel — BasketMatch" };

export default function Padel() {
  return <main className="shell">
    <Header />
    <section className="venues"><div className="eyebrow">RACKET SPORTS</div><h2>Padel</h2><p className="muted">Padel klubları və kortları. Oyun elanları tezliklə əlavə olunacaq. Siyahı ilkindir, getməzdən əvvəl məkanla dəqiqləşdirin.</p><VenueGrid sport="padel" /></section>
  </main>;
}
