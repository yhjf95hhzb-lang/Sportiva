import { getT } from "../../lib/i18n-server";
import type { Metadata } from "next";
import Header from "../components/Header";
import VenueGrid from "../components/VenueGrid";
import { getVenues } from "../../lib/venues";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Padel — BasketMatch" };

export default async function Padel() {
  const t = getT();
  const venues = (await getVenues()).filter((v) => v.sport === "padel");
  return <main className="shell">
    <Header />
    <section className="venues"><div className="eyebrow">{t("RAKET İDMANI")}</div><h2>{t("Padel")}</h2><p className="muted">{t("Padel klubları və kortları. Siyahı ilkindir, getməzdən əvvəl məkanla dəqiqləşdirin.")}</p><p><a className="primary" href="/games?sport=padel">{t("Elanlar və yeni elan →")}</a></p><VenueGrid venues={venues} /></section>
  </main>;
}
