"use client";

import { useEffect, useState, type FormEvent } from "react";
import { currentUser, readSession, type User } from "../../lib/auth";
import { SUPABASE_KEY, SUPABASE_URL, type Venue } from "../../lib/supabase";

type Game = { id: string; creator_id: string; creator_name: string; sport: string; venue_id: string; starts_at: string; level: string; spots: number; joined: number; note: string };
type Player = { game_id: string; user_id: string; name: string };
type Contact = { game_id: string; contact: string };

const EMPTY = { sport: "basketball", venue: "", starts: "", level: "İstənilən", spots: "4", note: "", contact: "" };

async function api(path: string, method = "GET", body?: object) {
  const session = readSession();
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method,
    cache: "no-store",
    headers: {
      apikey: SUPABASE_KEY,
      "Content-Type": "application/json",
      ...(session ? { Authorization: `Bearer ${session.access_token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error(data?.code === "P0001" ? data.message : "Sorğu alınmadı. Səhifəni yeniləyib yenidən cəhd edin.");
  return data;
}

// Vaxtlar Bakı vaxtı ilə göstərilir və daxil edilir
const when = (iso: string) => new Date(iso).toLocaleString("az-AZ", { timeZone: "Asia/Baku", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false });

export default function GameBoard() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [form, setForm] = useState(EMPTY);
  const [filter, setFilter] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    const u = await currentUser();
    setUser(u);
    setGames(await api(`games?select=*&starts_at=gt.${new Date().toISOString()}&order=starts_at`));
    setVenues(await api("venues?select=*&order=name"));
    setPlayers(u ? await api("game_players?select=game_id,user_id,name") : []);
    setContacts(u ? await api("game_contacts?select=game_id,contact") : []);
  }

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setMessage("");
    try {
      await currentUser();
      await action();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Xəta baş verdi.");
    }
    try {
      await load();
    } catch {
      setMessage("Elanları yükləmək alınmadı.");
    }
    setReady(true);
    setBusy(false);
  }

  useEffect(() => {
    const sport = new URLSearchParams(window.location.search).get("sport");
    if (sport === "basketball" || sport === "padel") {
      setFilter(sport);
      setForm({ ...EMPTY, sport });
    }
    run(async () => {});
  }, []);

  function create(e: FormEvent) {
    e.preventDefault();
    run(async () => {
      await api("rpc/create_game", "POST", { p_sport: form.sport, p_venue: form.venue, p_starts: `${form.starts}:00+04:00`, p_level: form.level, p_spots: Number(form.spots), p_note: form.note.trim(), p_contact: form.contact.trim() });
      setForm({ ...EMPTY, sport: form.sport });
      setFilter("");
      setMessage("Elan yerləşdirildi.");
    });
  }

  if (!ready) return <p className="muted">Yüklənir…</p>;

  const shown = games.filter((g) => !filter || g.sport === filter);

  return <>
    {user ? <div className="account">
      <h3>Yeni elan</h3>
      <form onSubmit={create}>
        <select value={form.sport} onChange={(e) => setForm({ ...form, sport: e.target.value, venue: "" })}><option value="basketball">Basketball</option><option value="padel">Padel</option></select>
        <select required value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })}><option value="">Məkanı seçin</option>{venues.filter((v) => v.sport === form.sport).map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}</select>
        <label>Tarix və saat (Bakı)<input type="datetime-local" required value={form.starts} onChange={(e) => setForm({ ...form, starts: e.target.value })} /></label>
        <label>Səviyyə<select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}><option>İstənilən</option><option>Başlanğıc</option><option>Orta</option><option>Güclü</option></select></label>
        <label>Neçə oyunçu lazımdır?<input type="number" min={1} max={20} required value={form.spots} onChange={(e) => setForm({ ...form, spots: e.target.value })} /></label>
        <input placeholder="Qeyd (istəyə bağlı)" maxLength={300} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
        <input placeholder="Əlaqə: telefon və ya Telegram" required minLength={3} maxLength={100} value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
        <small>Əlaqə məlumatını yalnız elana qoşulanlar görür.</small>
        <button className="primary" disabled={busy}>Elan yerləşdir</button>
      </form>
    </div> : <p className="muted">Elan yaratmaq və qoşulmaq üçün <a className="textLink" href="/login">daxil olun</a>.</p>}
    <p role="alert" className="eyebrow">{message}</p>
    <h3>Açıq elanlar</h3>
    <div className="account"><select aria-label="İdman növü" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="">Hamısı</option><option value="basketball">Basketball</option><option value="padel">Padel</option></select></div>
    {!shown.length && <p className="muted">Hələ açıq elan yoxdur.</p>}
    <div className="venueGrid">{shown.map((g) => {
      const venue = venues.find((v) => v.id === g.venue_id);
      const mine = user?.id === g.creator_id;
      const inGame = players.some((p) => p.game_id === g.id && p.user_id === user?.id);
      const contact = contacts.find((c) => c.game_id === g.id);
      const names = players.filter((p) => p.game_id === g.id).map((p) => p.name).join(", ");
      return <article className="venue account" key={g.id}>
        <small>{g.sport === "padel" ? "PADEL" : "BASKETBALL"} · {when(g.starts_at)}</small>
        <b>{venue?.name}</b>
        <p>{g.creator_name} · Səviyyə: {g.level}</p>
        {g.note && <p>{g.note}</p>}
        <span>Qoşulub: {g.joined}/{g.spots}</span>
        {contact && <p>Əlaqə: {contact.contact}</p>}
        {mine && names && <p>Oyunçular: {names}</p>}
        {user && (mine
          ? <button disabled={busy} onClick={() => { if (confirm("Elan silinsin?")) run(async () => { await api(`games?id=eq.${g.id}`, "DELETE"); }); }}>Elanı sil</button>
          : inGame
            ? <button disabled={busy} onClick={() => run(async () => { await api(`game_players?game_id=eq.${g.id}&user_id=eq.${user.id}`, "DELETE"); })}>Oyundan çıx</button>
            : <button disabled={busy || g.joined >= g.spots} onClick={() => run(async () => { await api("game_players", "POST", { game_id: g.id }); })}>{g.joined >= g.spots ? "Yer yoxdur" : "Qoşul"}</button>)}
      </article>;
    })}</div>
  </>;
}
