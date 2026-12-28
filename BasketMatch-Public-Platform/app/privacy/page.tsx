import type { Metadata } from "next";
import Header from "../components/Header";
import { getT } from "../../lib/i18n-server";

export const metadata: Metadata = { title: "Məxfilik — BasketMatch" };

export default function Privacy() {
  const t = getT();
  return <main className="shell">
    <Header />
    <section className="venues"><h2>{t("Məxfilik siyasəti")}</h2><div className="muted">
      <h3>{t("Hansı məlumatları saxlayırıq")}</h3>
      <p>{t("Adınız, e-poçtunuz, şifrəniz (açıq şəkildə deyil, heş formasında), yaratdığınız və qoşulduğunuz elanlar, elanda yazdığınız əlaqə məlumatı, göndərdiyiniz təklif və şikayətlər.")}</p>
      <h3>{t("Kim nəyi görür")}</h3>
      <p>{t("Elan, qeyd və elan sahibinin adı hamıya açıqdır. Əlaqə məlumatını elan sahibi və elana qoşulan istənilən qeydiyyatlı istifadəçi görür. Oyunçuların adını elan sahibi görür. Təklif və şikayətləri, e-poçtunuzla birlikdə, admin görür.")}</p>
      <h3>{t("Harada saxlanılır")}</h3>
      <p>{t("Məlumatlar Supabase xidmətində (Frankfurt) saxlanılır, sayt Render xidmətində (ABŞ) işləyir. Giriş sessiyası brauzerinizin yaddaşında saxlanılır, dil seçimi isə cookie faylında. Məlumatlarınızı satmırıq.")}</p>
      <h3>{t("Silmək")}</h3>
      <p>{t("Profil səhifəsindən hesabınızı silə bilərsiniz. Onunla birlikdə elanlarınız, qoşulmalarınız və mesajlarınız da silinir.")}</p>
    </div></section>
  </main>;
}
