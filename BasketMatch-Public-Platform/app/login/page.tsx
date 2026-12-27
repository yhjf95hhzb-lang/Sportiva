import type { Metadata } from "next";
import Header from "../components/Header";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Daxil ol — BasketMatch" };

export default function Login() {
  return <main className="shell">
    <Header />
    <section className="venues"><LoginForm /></section>
  </main>;
}
