import { getT } from "../../lib/i18n-server";
import type { Venue } from "../../lib/supabase";

const mapsUrl = (v: Venue) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${v.name}, ${v.address}`)}`;

export default function VenueGrid({ venues }: { venues: Venue[] }) {
  const t = getT();
  return <div className="venueGrid">{venues.map((v) => <article className="venue" key={v.id}>
    {v.photo_url
      ? <img className="venuePhoto" src={v.photo_url} alt={v.name} loading="lazy" />
      : <div className="venuePhoto" aria-hidden="true">{v.sport === "padel" ? "🎾" : "🏀"}</div>}
    <small>{t(v.sport === "padel" ? "Padel" : "Basketbol").toUpperCase()} · {v.city}</small>
    <b><a className="venueLink" href={mapsUrl(v)} target="_blank" rel="noopener noreferrer">{v.name}</a></b>
    <p>📍 {v.address}</p>
    <p>🕒 {v.hours || t("İş saatları hələ əlavə edilməyib")}</p>
    <p>📞 {v.phone ? <a className="venuePhone" href={`tel:${v.phone.replace(/[^+0-9]/g, "")}`}>{v.phone}</a> : t("Nömrə hələ əlavə edilməyib")}</p>
    <span>{t(v.verification === "verified" ? "Təsdiqlənib" : "Təsdiq gözləyir")} · {t("Xəritədə aç →")}</span>
  </article>)}</div>;
}
