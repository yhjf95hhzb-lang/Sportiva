import { SUPABASE_KEY, SUPABASE_URL } from "./supabase";

const STORE = "bm_session";

export type Session = { access_token: string; refresh_token: string };
export type User = { id: string; email: string; user_metadata?: { name?: string } };

async function auth(path: string, body?: object, token?: string, method = body ? "POST" : "GET") {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/${path}`, {
    method,
    cache: "no-store",
    headers: {
      apikey: SUPABASE_KEY,
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(explain(data.error_code || data.code, res.status)), { status: res.status });
  return data;
}

function explain(code: string, status: number) {
  if (code === "invalid_credentials") return "E-poçt və ya şifrə yanlışdır.";
  if (code === "email_not_confirmed") return "E-poçtunuz hələ təsdiqlənməyib. Gələn məktubdakı linkə keçin.";
  if (code === "user_already_exists") return "Bu e-poçtla hesab artıq var.";
  if (code === "weak_password") return "Şifrə çox zəifdir. Daha uzun şifrə seçin.";
  if (code === "email_address_not_authorized") return "Təsdiq məktubu göndərilə bilmədi. Qeydiyyat hələ tam qurulmayıb.";
  if (status === 429) return "Çox sayda cəhd oldu. Bir az sonra yenidən yoxlayın.";
  if (code === "same_password") return "Yeni şifrə köhnəsindən fərqli olmalıdır.";
  if (code === "reauthentication_needed") return "Təhlükəsizlik üçün çıxış edib yenidən daxil olun.";
  return "Sorğu alınmadı. Yenidən cəhd edin.";
}

export function readSession(): Session | null {
  try {
    return JSON.parse(localStorage.getItem(STORE) || "null");
  } catch {
    return null;
  }
}

export function saveSession(session: Session | null) {
  try {
    if (session) localStorage.setItem(STORE, JSON.stringify({ access_token: session.access_token, refresh_token: session.refresh_token }));
    else localStorage.removeItem(STORE);
  } catch {}
}

export async function signIn(email: string, password: string) {
  saveSession(await auth("token?grant_type=password", { email, password }));
}

// true: istifadəçi dərhal daxil oldu; false: e-poçtu təsdiqləməlidir
export async function signUp(name: string, email: string, password: string) {
  const redirect = encodeURIComponent(`${window.location.origin}/login`);
  const data = await auth(`signup?redirect_to=${redirect}`, { email, password, data: { name } });
  if (!data.access_token) return false;
  saveSession(data);
  return true;
}

export async function currentUser(): Promise<User | null> {
  const session = readSession();
  if (!session) return null;
  try {
    return await auth("user", undefined, session.access_token);
  } catch {
    try {
      const fresh = await auth("token?grant_type=refresh_token", { refresh_token: session.refresh_token });
      saveSession(fresh);
      return fresh.user;
    } catch (error) {
      const status = (error as { status?: number }).status;
      if (status === 400 || status === 401 || status === 403) saveSession(null);
      return null;
    }
  }
}

export async function signOut() {
  const session = readSession();
  saveSession(null);
  if (session) await auth("logout?scope=local", {}, session.access_token).catch(() => {});
}

export async function requestReset(email: string) {
  const redirect = encodeURIComponent(`${window.location.origin}/login`);
  await auth(`recover?redirect_to=${redirect}`, { email });
}

export async function updateUser(changes: { password?: string; data?: { name: string } }) {
  await currentUser();
  const session = readSession();
  if (!session) throw new Error("Əvvəlcə daxil olun.");
  await auth("user", changes, session.access_token, "PUT");
}
