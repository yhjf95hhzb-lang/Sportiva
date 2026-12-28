"use client";

import { useEffect, useState, type FormEvent } from "react";
import { SUPABASE_KEY, SUPABASE_URL, type Venue } from "../../lib/supabase";

type Game = { id: string; creator_name: string; sport: string; starts_at: string; note: string };
type Report = { game_id: string; reason: string };
type Feedback = { id: string; email: string; kind: string; message: string; created_at: string };

const EMPTY = { sport: "basketball", name: "", city: "", address: "", hours: "", phone: "", photo_url: "" };

async function call(path: string, token: string, init: RequestInit = {}) {
  const res = await fetch(SUPABASE_URL + path, {
    ...init,
    cache: "no-store",
    headers: init.headers ?? {
      apikey: SUPABASE_KEY,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (res.status === 401) throw new Error("Sessiya bitib. Çıxış edib yenidən daxil olun.");
  if (!res.ok) throw new Error(`Sorğu alınmadı (${res.status}).`);
  return res.json();
}

export default function Admin() {
  const [token, setToken] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [venues, setVenues] = useState<Venue[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function load(t: string) {
    const admins = await call("/rest/v1/admins?select=user_id", t);
    if (!admins.length) throw new Error("Bu hesabın admin icazəsi yoxdur.");
    setVenues(await call("/rest/v1/venues?select=*&order=sport,created_at,id", t));
    setGames(await call("/rest/v1/games?select=*&order=starts_at.desc&limit=100", t));
    setReports(await call("/rest/v1/reports?select=game_id,reason", t));
    setFeedback(await call("/rest/v1/feedback?select=*&order=created_at.desc&limit=200", t));
    setToken(t);
  }

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setMessage("");
    try {
      await action();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Xəta baş verdi.");
    }
    setBusy(false);
  }

  function logout() {
    sessionStorage.removeItem("bm_token");
    setToken("");
    setVenues([]);
    setForm(EMPTY);
    setEditing("");
    setMessage("");
  }

  useEffect(() => {
    const saved = sessionStorage.getItem("bm_token");
    if (saved) run(() => load(saved));
  }, []);

  function login(e: FormEvent) {
    e.preventDefault();
    run(async () => {
      let session;
      try {
        session = await call("/auth/v1/token?grant_type=password", "", { method: "POST", body: JSON.stringify({ email, password }) });
      } catch {
        throw new Error("E-poçt və ya şifrə yanlışdır.");
      }
      await load(session.access_token);
      sessionStorage.setItem("bm_token", session.access_token);
      setPassword("");
    });
  }

  async function change(method: string, query: string, body?: object) {
    const rows = await call(`/rest/v1/venues${query}`, token, { method, body: body ? JSON.stringify(body) : undefined });
    if (!rows.length) throw new Error("Dəyişiklik edilmədi.");
    await load(token);
  }

  function uploadPhoto(file: File) {
    run(async () => {
      const types: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
      const ext = types[file.type];
      if (!ext) throw new Error("Yalnız JPG, PNG və ya WEBP şəkli seçin.");
      if (file.size > 5 * 1024 * 1024) throw new Error("Şəkil 5 MB-dan böyük olmamalıdır.");
      const name = `${Date.now()}.${ext}`;
      await call(`/storage/v1/object/venue-photos/${name}`, token, { method: "POST", body: file, headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}`, "Content-Type": file.type } });
      setForm((current) => ({ ...current, photo_url: `${SUPABASE_URL}/storage/v1/object/public/venue-photos/${name}` }));
      setMessage("Şəkil yükləndi. İndi “Yadda saxla” və ya “Əlavə et” basın.");
    });
  }

  function save(e: FormEvent) {
    e.preventDefault();
    run(async () => {
      if (editing) await change("PATCH", `?id=eq.${encodeURIComponent(editing)}`, form);
      else await change("POST", "", form);
      setForm(EMPTY);
      setEditing("");
    });
  }

  async function removeGame(id: string) {
    const rows = await call(`/rest/v1/games?id=eq.${id}`, token, { method: "DELETE" });
    if (!rows.length) throw new Error("Elan silinmədi.");
    await load(token);
  }

  async function clearReports(id: string) {
    await call(`/rest/v1/reports?game_id=eq.${id}`, token, { method: "DELETE" });
    await load(token);
  }

  async function removeFeedback(id: string) {
    await call(`/rest/v1/feedback?id=eq.${id}`, token, { method: "DELETE" });
    await load(token);
  }

  if (!token) return <main className="admin">
    <a className="brand" href="/">BASKET<span>MATCH</span></a>
    <h1>Admin girişi</h1>
    <form onSubmit={login}>
      <input type="email" placeholder="E-poçt" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Şifrə" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="primary" disabled={busy}>Daxil ol</button>
    </form>
    <p role="alert">{message}</p>
  </main>;

  return <main className="admin">
    <a className="brand" href="/">BASKET<span>MATCH</span></a>
    <h1>Admin panel</h1>
    <button onClick={logout}>Çıxış</button>
    <h2>{editing ? "Məkanı redaktə et" : "Yeni məkan"}</h2>
    <form onSubmit={save}>
      <select value={form.sport} onChange={(e) => setForm({ ...form, sport: e.target.value })}><option value="basketball">Basketbol</option><option value="padel">Padel</option></select>
      <input placeholder="Ad" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Şəhər" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
      <input placeholder="Ünvan" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
      <input placeholder="İş saatları (məs: 09:00–23:00)" value={form.hours} onChange={(e) => setForm({ ...form, hours: e.target.value })} />
      <input type="tel" placeholder="Əlaqə nömrəsi" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <label>Məkanın şəkli<input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={(e) => { const file = e.target.files?.[0]; if (file) uploadPhoto(file); e.target.value = ""; }} /></label>
      {form.photo_url && <img src={form.photo_url} alt="" style={{ maxWidth: "100%", borderRadius: 10 }} />}
      <button className="primary" disabled={busy}>{editing ? "Yadda saxla" : "Əlavə et"}</button>
      {editing && <button type="button" onClick={() => { setEditing(""); setForm(EMPTY); }}>Ləğv et</button>}
    </form>
    <p role="alert">{message}</p>
    <h2>Elanlar ({games.length}) · Şikayətlər ({reports.length})</h2>
    {games.map((g) => {
      const complaints = reports.filter((r) => r.game_id === g.id);
      return <article key={g.id}>
        <div><b>{g.creator_name} · {g.sport}</b><small>{new Date(g.starts_at).toLocaleString("az-AZ", { timeZone: "Asia/Baku" })} · {g.note}</small>{complaints.map((r, i) => <small key={i}>Şikayət: {r.reason}</small>)}</div>
        {complaints.length > 0 && <button disabled={busy} onClick={() => run(() => clearReports(g.id))}>Şikayəti bağla</button>}
        <button disabled={busy} onClick={() => { if (confirm("Elan silinsin?")) run(() => removeGame(g.id)); }}>Elanı sil</button>
      </article>;
    })}
    <h2>Təklif və şikayətlər ({feedback.length})</h2>
    {feedback.map((f) => <article key={f.id}>
      <div><b>{f.kind === "complaint" ? "Şikayət" : "Təklif"} · {f.email}</b><small>{new Date(f.created_at).toLocaleString("az-AZ", { timeZone: "Asia/Baku" })}</small><span>{f.message}</span></div>
      <button disabled={busy} onClick={() => { if (confirm("Mesaj silinsin?")) run(() => removeFeedback(f.id)); }}>Sil</button>
    </article>)}
    <h2>Məkanlar ({venues.length})</h2>
    {venues.map((v) => <article key={v.id}>
      <div><b>{v.name}</b><small>{v.sport} · {v.city} · {v.address} · {v.verification === "verified" ? "Təsdiqlənib" : "Təsdiq gözləyir"}</small></div>
      <button disabled={busy} onClick={() => run(() => change("PATCH", `?id=eq.${encodeURIComponent(v.id)}`, { verification: v.verification === "verified" ? "needs_admin_verification" : "verified" }))}>{v.verification === "verified" ? "Təsdiqi ləğv et" : "Təsdiqlə"}</button>
      <button disabled={busy} onClick={() => { setEditing(v.id); setForm({ sport: v.sport, name: v.name, city: v.city, address: v.address, hours: v.hours ?? "", phone: v.phone ?? "", photo_url: v.photo_url ?? "" }); window.scrollTo({ top: 0 }); }}>Redaktə</button>
      <button disabled={busy} onClick={() => { if (confirm(`"${v.name}" silinsin?`)) run(() => change("DELETE", `?id=eq.${encodeURIComponent(v.id)}`)); }}>Sil</button>
    </article>)}
  </main>;
}
