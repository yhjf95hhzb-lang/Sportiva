"use client";

import { useEffect, useState } from "react";
import { useLang } from "./Lang";
import { readSession } from "../../lib/auth";

export default function AccountLink() {
  const { t } = useLang();
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => setSignedIn(readSession() !== null), []);
  return <a className="login" href="/login">{t(signedIn ? "Hesabım" : "Daxil ol")}</a>;
}
