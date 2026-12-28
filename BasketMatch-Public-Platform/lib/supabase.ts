// Publishable açar brauzerdə görünmək üçündür; təhlükəsizliyi bazadakı RLS qaydaları təmin edir.
export const SUPABASE_URL = "https://cfsxbdtnjottyjutkixc.supabase.co";
export const SUPABASE_KEY = "sb_publishable_AaEZhYJmbdPG-F8O3x-OfQ_GN7QHac6";

export type Venue = {
  id: string;
  sport: string;
  name: string;
  city: string;
  address: string;
  verification: string;
  hours?: string | null;
  phone?: string | null;
  photo_url?: string | null;
};
