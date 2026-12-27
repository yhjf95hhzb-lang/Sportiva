import type { Metadata } from "next";
import Header from "../components/Header";

export const metadata: Metadata = { title: "Məxfilik — BasketMatch" };

export default function Privacy() {
  return <main className="shell">
    <Header />
    <section className="venues"><h2>Məxfilik siyasəti</h2><div className="muted">
      <h3>Hansı məlumatları saxlayırıq</h3>
      <p>Adınız, e-poçtunuz, şifrəniz (açıq şəkildə deyil, heş formasında), yaratdığınız və qoşulduğunuz elanlar, elanda yazdığınız əlaqə məlumatı və göndərdiyiniz şikayətlər.</p>
      <h3>Kim nəyi görür</h3>
      <p>Elan, qeyd və elan sahibinin adı hamıya açıqdır. Əlaqə məlumatını elan sahibi və elana qoşulan istənilən qeydiyyatlı istifadəçi görür. Oyunçuların adını elan sahibi görür. Şikayətləri admin görür.</p>
      <h3>Harada saxlanılır</h3>
      <p>Məlumatlar Supabase xidmətində (Frankfurt) saxlanılır, sayt Render xidmətində (ABŞ) işləyir. Giriş sessiyası brauzerinizin yaddaşında saxlanılır. Məlumatlarınızı satmırıq.</p>
      <h3>Silmək</h3>
      <p>Profil səhifəsindən hesabınızı silə bilərsiniz. Onunla birlikdə elanlarınız və qoşulmalarınız da silinir.</p>
    </div></section>
  </main>;
}
