"use client";

import { useEffect, useState } from "react";
import { readSession } from "../../lib/auth";

export default function AccountLink() {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => setSignedIn(readSession() !== null), []);
  return <a className="login" href="/login">{signedIn ? "Hesabım" : "Daxil ol"}</a>;
}
