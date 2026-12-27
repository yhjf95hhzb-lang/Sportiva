import AccountLink from "./AccountLink";

export default function Header() {
  return <header className="nav"><a className="brand" href="/">BASKET<span>MATCH</span></a><nav><a href="/basketball">Basketball</a><a href="/padel">Padel</a><a href="/games">Elanlar</a><a href="/venues">Məkanlar</a></nav><AccountLink /></header>;
}
