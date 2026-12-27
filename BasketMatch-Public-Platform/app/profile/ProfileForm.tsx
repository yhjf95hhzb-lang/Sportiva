"use client";

import { useEffect, useState, type FormEvent } from "react";
import { currentUser, readSession, saveSession, updateUser, type User } from "../../lib/auth";
import { SUPABASE_KEY, SUPABASE_URL } from "../../lib/supabase";

export default function ProfileForm() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (window.location.search.includes("reset=1")) setMessage("Yeni şifrənizi təyin edin.");
    currentUser().then((u) => { setUser(u); setName(u?.user_metadata?.name ?? ""); setReady(true); });
  }, []);

  async function run(action: () => Promise<void>, done: string) {
    setBusy(true);
    setMessage("");
    try {
      await action();
      setMessage(done);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Xəta baş verdi.");
    }
    setBusy(false);
  }

  function saveName(e: FormEvent) {
    e.preventDefault();
    run(() => updateUser({ data: { name: name.trim() } }), "Ad yeniləndi. Yeni elanlarda görünəcək.");
  }

  function savePassword(e: FormEvent) {
    e.preventDefault();
    run(async () => { await updateUser({ password }); setPassword(""); }, "Şifrə dəyişdirildi.");
  }

  function remove() {
    if (!confirm("Hesabınız və elanlarınız həmişəlik silinsin?")) return;
    run(async () => {
      await currentUser();
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/delete_account`, {
        method: "POST",
        headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${readSession()?.access_token}`, "Content-Type": "application/json" },
        body: "{}",
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.code === "P0001" ? data.message : "Hesab silinmədi.");
      }
      saveSession(null);
      window.location.replace("/");
    }, "");
  }

  if (!ready) return <p className="muted">Yüklənir…</p>;
  if (!user) return <p className="muted">Profil üçün <a className="textLink" href="/login">daxil olun</a>.</p>;

  return <div className="account">
    <p className="muted">{user.email}</p>
    <p role="alert">{message}</p>
    <form onSubmit={saveName}>
      <label>Ad<input required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} /></label>
      <button disabled={busy}>Adı yadda saxla</button>
    </form>
    <h3>Şifrəni dəyiş</h3>
    <form onSubmit={savePassword}>
      <input type="password" placeholder="Yeni şifrə (ən azı 8 simvol)" autoComplete="new-password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
      <button disabled={busy}>Şifrəni dəyiş</button>
    </form>
    <h3>Hesabı sil</h3>
    <button disabled={busy} onClick={remove}>Hesabımı sil</button>
  </div>;
}
