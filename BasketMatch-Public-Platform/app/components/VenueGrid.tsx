import venues from "../../data/venues.seed.json";

export default function VenueGrid({ sport }: { sport?: "basketball" | "padel" }) {
  const list = sport ? venues.filter((v) => v.sport === sport) : venues;
  return <div className="venueGrid">{list.map((v) => <article className="venue" key={v.id}><small>{v.sport === "padel" ? "PADEL" : "BASKETBALL"} · {v.city}</small><b>{v.name}</b><p>{v.address}</p><span>{v.verification === "needs_admin_verification" ? "Təsdiq gözləyir" : "Təsdiqlənib"}</span></article>)}</div>;
}
