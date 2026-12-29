import AccountLink from "./components/AccountLink";
import VenueGrid from "./components/VenueGrid";
import { LangSwitch } from "./components/Lang";
import { getT } from "../lib/i18n-server";
import { getVenues } from "../lib/venues";

export const dynamic = "force-dynamic";

export default async function Home() {
  const t = getT();
  const venues = await getVenues();
  const basketball = venues.filter((v)=>v.sport==="basketball");
  const padel = venues.filter((v)=>v.sport==="padel");
  return <main className="shell">
    <header className="nav"><a className="brand" href="/">BASKET<span>MATCH</span></a><nav><a href="#basketball">{t("Basketbol")}</a><a href="#padel">{t("Padel")}</a><a href="/games">{t("Elanlar")}</a><a href="#how">{t("Necə işləyir?")}</a><a href="/feedback">{t("Təklif və şikayət")}</a></nav><LangSwitch /><AccountLink /></header>
    <section className="hero"><div className="eyebrow">{t("AZƏRBAYCANIN OYUN İCMA PLATFORMASI")}</div><h1>{t("Oyuna yer tap.")}<br/><em>{t("Komandanı qur.")}</em></h1><p>{t("Basketbol və padel oyunları üçün oyunçu tap, elanlara qoşul və öz oyununı təşkil et.")}</p><div className="actions"><a className="primary" href="/games">{t("Oyun elanları")}</a><a className="primary" href="#basketball">{t("Basketbola keç")}</a><a className="secondary" href="#padel">{t("Padelə keç")}</a></div><div className="stats"><div><b>2</b><small>{t("İdman bölməsi")}</small></div><div><b>{basketball.length + padel.length}</b><small>{t("İlkin məkan qeydi")}</small></div><div><b>AZ</b><small>{t("Azərbaycan")}</small></div></div></section>
    <section id="basketball" className="sport"><div><div className="eyebrow">{t("01 / KOMANDA İDMANI")}</div><h2>{t("Basketbol")}</h2><p>{t("Komanda axtar, oyunçu tap və basketbol elanları yarat.")}</p><a className="primary" href="/basketball">{t("Basketbol bölməsinə daxil ol →")}</a></div><a className="sportCard orange" href="/games?sport=basketball"><span>🏀</span><b>{t("Növbəti oyununu")}<br/>{t("tap.")}</b><small>{t("Oyunlar · Komandalar · Arenalar")}</small></a></section>
    <section id="padel" className="sport reverse"><div><div className="eyebrow">{t("02 / RAKET İDMANI")}</div><h2>{t("Padel")}</h2><p>{t("Padel partnyoru tap, səviyyənə uyğun oyunlara qoşul və öz matçını yarat.")}</p><a className="primary" href="/padel">{t("Padel bölməsinə daxil ol →")}</a></div><a className="sportCard green" href="/games?sport=padel"><span>🎾</span><b>{t("Padel üçün")}<br/>{t("tərəfdaş tap.")}</b><small>{t("Matçlar · Oyunçular · Klublar")}</small></a></section>
    <section className="venues"><div className="eyebrow">{t("MƏKAN KATALOQU")}</div><h2>{t("İlkin məkan kataloqu")}</h2><p className="muted">{t("Aşağıdakı məkanlar açıq mənbələrdən toplanmış ilkin siyahıdır. Tam və rəsmi siyahı kimi qəbul edilməməlidir; admin təsdiqi və istifadəçi təklifləri ilə genişləndirilməlidir.")}</p><VenueGrid venues={venues.slice(0,8)} /><a href="/venues" className="textLink">{t("Bütün məkanlara bax →")}</a></section>
    <section id="how" className="how"><div className="eyebrow">{t("SADƏ ADDIMLAR")}</div><h2>{t("Oyuna qoşulmaq bu qədər asandır.")}</h2><div className="steps"><a href="#basketball"><b>01</b><h3>{t("İdmanı seç")}</h3><p>{t("Basketbol və ya Padel bölməsinə keç.")}</p></a><a href="/venues"><b>02</b><h3>{t("Məkanı seç")}</h3><p>{t("Elan yaradarkən kataloqdan arena və ya klubu seç.")}</p></a><a href="/games"><b>03</b><h3>{t("Oyuna qoşul")}</h3><p>{t("Elana qoşul, əlaqə məlumatını gör və oyuna gəl.")}</p></a></div></section>
    <footer><a className="brand" href="/">BASKET<span>MATCH</span></a><small>{t("© 2026 BasketMatch. Platforma ilkin quruluş mərhələsindədir.")}</small><small><a className="textLink" href="/feedback">{t("Təklif və şikayət")}</a> · <a className="textLink" href="/privacy">{t("Məxfilik")}</a></small></footer>
  </main>;
}
