import type { Metadata } from "next";
import Header from "../components/Header";
import VenueGrid from "../components/VenueGrid";

export const metadata: Metadata = { title: "Bütün məkanlar — BasketMatch" };

export default function Venues() {
  return <main className="shell">
    <Header />
    <section className="venues"><div className="eyebrow">VENUE DIRECTORY</div><h2>Bütün məkanlar</h2><p className="muted">Basketbol və padel məkanları. Siyahı ilkindir, getməzdən əvvəl məkanla dəqiqləşdirin.</p><VenueGrid  /></section>
  </main>;
}
