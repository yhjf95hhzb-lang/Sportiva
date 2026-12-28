import { cookies } from "next/headers";
import { toLang, translate } from "./i18n";

export function getLang() {
  return toLang(cookies().get("lang")?.value);
}

export function getT() {
  const lang = getLang();
  return (text: string) => translate(lang, text);
}
