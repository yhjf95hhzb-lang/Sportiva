import { getT } from "../../lib/i18n-server";
import type { Metadata } from "next";
import Header from "../components/Header";
import VenueGrid from "../components/VenueGrid";
import { getVenues } from "../../lib/venues";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Basketball — BasketMatch" };

export default async function Basketball() {
  const t = getT();
  const venues = (await getVenues()).filter((v) => v.sport === "basketball");
  return <main className="shell">
    <Header />
    <section className="venues"><div className="eyebrow">{t("KOMANDA İDMANI")}</div><h2>{t("Basketbol")}</h2><p className="muted">{t("Basketbol oynaya biləcəyiniz məkanlar. Siyahı ilkindir, getməzdən əvvəl məkanla dəqiqləşdirin.")}</p><p><a className="primary" href="/games?sport=basketball">{t("Elanlar və yeni elan →")}</a></p><VenueGrid venues={venues} /></section>
  </main>;
}
