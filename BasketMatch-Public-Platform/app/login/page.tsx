import type { Metadata } from "next";
import Header from "../components/Header";

export const metadata: Metadata = { title: "Daxil ol — BasketMatch" };

export default function Login() {
  return <main className="shell">
    <Header />
    <section className="venues"><h2>Daxil ol</h2><p className="muted">Hesab sistemi hazırlanır. Qeydiyyat və giriş tezliklə aktiv olacaq.</p><a className="textLink" href="/">← Ana səhifə</a></section>
  </main>;
}
