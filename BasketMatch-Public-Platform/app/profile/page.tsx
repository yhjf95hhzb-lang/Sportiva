import { getT } from "../../lib/i18n-server";
import type { Metadata } from "next";
import Header from "../components/Header";
import ProfileForm from "./ProfileForm";

export const metadata: Metadata = { title: "Profil — BasketMatch" };

export default function Profile() {
  const t = getT();
  return <main className="shell">
    <Header />
    <section className="venues"><h2>{t("Profil")}</h2><ProfileForm /></section>
  </main>;
}
