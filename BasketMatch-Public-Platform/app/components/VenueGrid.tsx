import { getT } from "../../lib/i18n-server";
import type { Venue } from "../../lib/supabase";

export default function VenueGrid({ venues }: { venues: Venue[] }) {
  const t = getT();
  return <div className="venueGrid">{venues.map((v) => <article className="venue" key={v.id}><small>{v.sport === "padel" ? "PADEL" : "BASKETBALL"} · {v.city}</small><b>{v.name}</b><p>{v.address}</p><span>{t(v.verification === "verified" ? "Təsdiqlənib" : "Təsdiq gözləyir")}</span></article>)}</div>;
}
