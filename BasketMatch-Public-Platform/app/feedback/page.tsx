import type { Metadata } from "next";
import Header from "../components/Header";
import FeedbackForm from "./FeedbackForm";
import { getT } from "../../lib/i18n-server";

export const metadata: Metadata = { title: "Təklif və şikayətlər — BasketMatch" };

export default function Feedback() {
  const t = getT();
  return <main className="shell">
    <Header />
    <section className="venues"><h2>{t("Təklif və şikayətlər")}</h2><FeedbackForm /></section>
  </main>;
}
