import type { Metadata } from "next";
import Header from "../components/Header";
import VenueGrid from "../components/VenueGrid";
import { getVenues } from "../../lib/venues";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Padel — BasketMatch" };

export default async function Padel() {
  const venues = (await getVenues()).filter((v) => v.sport === "padel");
  return <main className="shell">
    <Header />
    <section className="venues"><div className="eyebrow">RACKET SPORTS</div><h2>Padel</h2><p className="muted">Padel klubları və kortları. Siyahı ilkindir, getməzdən əvvəl məkanla dəqiqləşdirin.</p><p><a className="primary" href="/games?sport=padel">Elanlar və yeni elan →</a></p><VenueGrid venues={venues} /></section>
  </main>;
}
