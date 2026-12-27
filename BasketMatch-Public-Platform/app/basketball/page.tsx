import type { Metadata } from "next";
import Header from "../components/Header";
import VenueGrid from "../components/VenueGrid";

export const metadata: Metadata = { title: "Basketball — BasketMatch" };

export default function Basketball() {
  return <main className="shell">
    <Header />
    <section className="venues"><div className="eyebrow">COURT SPORTS</div><h2>Basketball</h2><p className="muted">Basketbol oynaya biləcəyiniz məkanlar. Oyun elanları tezliklə əlavə olunacaq. Siyahı ilkindir, getməzdən əvvəl məkanla dəqiqləşdirin.</p><VenueGrid sport="basketball" /></section>
  </main>;
}
