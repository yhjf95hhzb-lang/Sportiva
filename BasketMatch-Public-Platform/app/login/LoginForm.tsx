"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLang } from "../components/Lang";
import { currentUser, requestReset, saveSession, signIn, signOut, signUp, type User } from "../../lib/auth";

export default function LoginForm() {
  const { t } = useLang();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [register, setRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    // Təsdiq linkindən qayıdanda sessiya ünvanın # hissəsində gəlir
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const access_token = hash.get("access_token");
    const refresh_token = hash.get("refresh_token");
    if (access_token && refresh_token) saveSession({ access_token, refresh_token });
    if (hash.get("error")) setMessage("Təsdiq linki etibarsızdır və ya vaxtı keçib.");
    if (window.location.hash) history.replaceState(null, "", "/login");
    if (access_token && refresh_token && hash.get("type") === "recovery") window.location.replace("/profile?reset=1");
    else if (access_token && refresh_token) window.location.reload();
    else currentUser().then((u) => { setUser(u); setReady(true); });
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      if (register) {
        if (await signUp(name.trim(), email, password)) window.location.reload();
        else {
          setMessage("E-poçtunuza təsdiq linki göndərildi. Linkə keçdikdən sonra daxil olun.");
          setRegister(false);
          setPassword("");
        }
      } else {
        await signIn(email, password);
        window.location.reload();
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Xəta baş verdi.");
    }
    setBusy(false);
  }

  async function forgot() {
    if (!email) return setMessage("Əvvəlcə e-poçtunuzu yazın.");
    setBusy(true);
    try {
      await requestReset(email);
      setMessage("Bu e-poçtla hesab varsa, bərpa linki göndərildi.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Xəta baş verdi.");
    }
    setBusy(false);
  }

  if (!ready) return <p className="muted">{t("Yüklənir…")}</p>;

  if (user) return <div className="account">
    <h2>{t("Xoş gəldin")}{user.user_metadata?.name ? `, ${user.user_metadata.name}` : ""}!</h2>
    <p className="muted">{user.email}</p>
    <p><a className="textLink" href="/profile">{t("Profil")}</a> · <a className="textLink" href="/games">{t("Elanlar")}</a></p>
    <button onClick={async () => { await signOut(); window.location.reload(); }}>{t("Çıxış")}</button>
  </div>;

  return <div className="account">
    <h2>{t(register ? "Qeydiyyat" : "Daxil ol")}</h2>
    <form onSubmit={submit}>
      {register && <small>{t("Qeydiyyatdan keçməzdən əvvəl oxuyun:")} <a className="textLink" href="/privacy">{t("məxfilik siyasəti")}</a></small>}
      {register && <input placeholder={t("Adınız")} autoComplete="name" required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />}
      <input type="email" placeholder={t("E-poçt")} autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder={t("Şifrə (ən azı 8 simvol)")} autoComplete={register ? "new-password" : "current-password"} required minLength={register ? 8 : undefined} value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="primary" disabled={busy}>{t(register ? "Qeydiyyatdan keç" : "Daxil ol")}</button>
    </form>
    <p role="alert">{t(message)}</p>
    {!register && <button type="button" disabled={busy} onClick={forgot}>{t("Şifrəni unutdum")}</button>}{" "}
    <button onClick={() => { setRegister(!register); setMessage(""); }}>{t(register ? "Hesabım var, daxil ol" : "Hesab yarat")}</button>
  </div>;
}
