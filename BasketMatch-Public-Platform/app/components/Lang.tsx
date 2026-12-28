"use client";

import { createContext, useContext } from "react";
import { translate, type Lang } from "../../lib/i18n";

const LangContext = createContext<Lang>("az");

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang() {
  const lang = useContext(LangContext);
  return { lang, t: (text: string) => translate(lang, text) };
}

export function LangSwitch() {
  const { lang } = useLang();
  function choose(next: Lang) {
    document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`;
    window.location.reload();
  }
  return <div className="lang">{(["az", "en", "ru"] as Lang[]).map((l) => <button key={l} type="button" aria-pressed={l === lang} onClick={() => choose(l)}>{l.toUpperCase()}</button>)}</div>;
}
