import seed from "../data/venues.seed.json";
import { SUPABASE_KEY, SUPABASE_URL, type Venue } from "./supabase";

export async function getVenues(): Promise<Venue[]> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/venues?select=*&order=sport,created_at,id`, {
      headers: { apikey: SUPABASE_KEY },
      cache: "no-store",
    });
    if (!res.ok) throw new Error(String(res.status));
    return await res.json();
  } catch (error) {
    console.error("Venues could not be loaded", error);
    return seed;
  }
}
