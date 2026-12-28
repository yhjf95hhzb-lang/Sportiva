import { getT } from "../../lib/i18n-server";
import type { Metadata } from "next";
import Header from "../components/Header";
import VenueGrid from "../components/VenueGrid";
import { getVenues } from "../../lib/venues";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Bütün məkanlar — BasketMatch" };

export default async function Venues() {
  const t = getT();
  const venues = (await getVenues());
  return <main className="shell">
    <Header />
    <section className="venues"><div className="eyebrow">{t("MƏKAN KATALOQU")}</div><h2>{t("Bütün məkanlar")}</h2><p className="muted">{t("Basketbol və padel məkanları. Siyahı ilkindir, getməzdən əvvəl məkanla dəqiqləşdirin.")}</p><p className="chips"><a href="#basketball">🏀 {t("Basketbol")}</a><a href="#padel">🎾 {t("Padel")}</a></p>
      <h3 id="basketball">{t("Basketbol məkanları")}</h3><VenueGrid venues={venues.filter((v) => v.sport === "basketball")} />
      <h3 id="padel">{t("Padel məkanları")}</h3><VenueGrid venues={venues.filter((v) => v.sport === "padel")} /></section>
  </main>;
}
