"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLang } from "../components/Lang";
import { currentUser, readSession, type User } from "../../lib/auth";
import { SUPABASE_KEY, SUPABASE_URL } from "../../lib/supabase";

export default function FeedbackForm() {
  const { t } = useLang();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [kind, setKind] = useState("suggestion");
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { currentUser().then((u) => { setUser(u); setReady(true); }); }, []);

  async function send(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      await currentUser();
      const res = await fetch(`${SUPABASE_URL}/rest/v1/feedback`, {
        method: "POST",
        headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${readSession()?.access_token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ kind, message: text.trim() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.code === "P0001" ? data.message : "Sorğu alınmadı. Yenidən cəhd edin.");
      }
      setText("");
      setMessage("Təşəkkürlər, mesajınız göndərildi.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Xəta baş verdi.");
    }
    setBusy(false);
  }

  if (!ready) return <p className="muted">{t("Yüklənir…")}</p>;
  if (!user) return <p className="muted">{t("Mesaj göndərmək üçün")} <a className="textLink" href="/login">{t("daxil olun")}</a>.</p>;

  return <div className="account">
    <p className="muted">{t("Fikrinizi yazın, yalnız admin görəcək.")}</p>
    <form onSubmit={send}>
      <select value={kind} onChange={(e) => setKind(e.target.value)}><option value="suggestion">{t("Təklif")}</option><option value="complaint">{t("Şikayət")}</option></select>
      <textarea required minLength={5} maxLength={1000} rows={6} placeholder={t("Mesajınız (ən azı 5 simvol)")} value={text} onChange={(e) => setText(e.target.value)} />
      <button className="primary" disabled={busy}>{t("Göndər")}</button>
    </form>
    <p role="alert">{t(message)}</p>
  </div>;
}
