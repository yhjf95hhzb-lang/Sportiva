"use client";

import { useEffect, useState, type FormEvent } from "react";
import { currentUser, saveSession, signIn, signOut, signUp, type User } from "../../lib/auth";

export default function LoginForm() {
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
    if (access_token && refresh_token) window.location.reload();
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

  if (!ready) return <p className="muted">Yüklənir…</p>;

  if (user) return <div className="account">
    <h2>Xoş gəldin{user.user_metadata?.name ? `, ${user.user_metadata.name}` : ""}!</h2>
    <p className="muted">{user.email}</p>
    <button onClick={async () => { await signOut(); window.location.reload(); }}>Çıxış</button>
  </div>;

  return <div className="account">
    <h2>{register ? "Qeydiyyat" : "Daxil ol"}</h2>
    <form onSubmit={submit}>
      {register && <input placeholder="Adınız" autoComplete="name" required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />}
      <input type="email" placeholder="E-poçt" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Şifrə (ən azı 8 simvol)" autoComplete={register ? "new-password" : "current-password"} required minLength={register ? 8 : undefined} value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="primary" disabled={busy}>{register ? "Qeydiyyatdan keç" : "Daxil ol"}</button>
    </form>
    <p role="alert">{message}</p>
    <button onClick={() => { setRegister(!register); setMessage(""); }}>{register ? "Hesabım var, daxil ol" : "Hesab yarat"}</button>
  </div>;
}
