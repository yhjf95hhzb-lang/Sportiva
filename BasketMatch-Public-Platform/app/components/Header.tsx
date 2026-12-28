import AccountLink from "./AccountLink";
import { LangSwitch } from "./Lang";
import { getT } from "../../lib/i18n-server";

export default function Header() {
  const t = getT();
  return <header className="nav"><a className="brand" href="/">BASKET<span>MATCH</span></a><nav><a href="/basketball">{t("Basketball")}</a><a href="/padel">{t("Padel")}</a><a href="/games">{t("Elanlar")}</a><a href="/venues">{t("Məkanlar")}</a><a href="/feedback">{t("Təklif və şikayət")}</a></nav><LangSwitch /><AccountLink /></header>;
}
