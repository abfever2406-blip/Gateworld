import { FormEvent, useState } from "react";
import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { ETHICS_URL, TERMS_URL } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { useHydrated, useStore } from "@/lib/store";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

async function hashPassword(password: string) {
  const data = new TextEncoder().encode(password);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(buf)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function LoginPage() {
  const { lang } = useI18n();
  const es = lang === "es";
  const registerAccount = useStore((s) => s.registerAccount);
  const loginAccount = useStore((s) => s.loginAccount);
  const hydrated = useHydrated();
  const sessionEmail = useStore((s) => s.sessionEmail);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState("");

  const [mode, setMode] = useState<"login" | "register">("register");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (!terms) {
      setError(es ? "Acepta los términos y el código de ética para continuar." : "Accept the terms and the code of ethics to continue.");
      return;
    }
    if (password.length < 6) {
      setError(es ? "La contraseña necesita al menos 6 caracteres." : "The password needs at least 6 characters.");
      return;
    }
    const passwordHash = await hashPassword(password);
    if (mode === "register") {
      if (name.trim().length < 2) {
        setError(es ? "Escribe tu nombre." : "Enter your name.");
        return;
      }
      const ok = registerAccount({ name, email, passwordHash });
      if (!ok) {
        setError(es ? "Ese correo ya tiene cuenta. Entra con él." : "That email already has an account. Sign in with it.");
        return;
      }
    } else if (!loginAccount(email, passwordHash)) {
      setError(es ? "Correo o contraseña incorrectos." : "Wrong email or password.");
    }
  };

  if (hydrated && sessionEmail) return <Navigate to="/" />;

  return (
    <Shell>
      <main id="contenido" className="section">
        <form className="auth-card" onSubmit={submit}>
          <p className="kicker">Gateworld</p>
          <h1>{mode === "register" ? (es ? "Crear cuenta" : "Create an account") : es ? "Entrar" : "Sign in"}</h1>
          <p className="muted">
            {es
              ? "La cuenta, la agenda y el carrito se guardan en la base de este navegador."
              : "The account, agenda and cart are stored in this browser's database."}
          </p>
          {mode === "register" ? (
            <label>
              {es ? "Nombre" : "Name"}
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </label>
          ) : null}
          <label>
            {es ? "Correo" : "Email"}
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </label>
          <label>
            {es ? "Contraseña" : "Password"}
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "register" ? "new-password" : "current-password"} />
          </label>
          <label className="check">
            <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
            <span>
              {es ? "Acepto los " : "I accept the "}
              <a href={TERMS_URL} target="_blank" rel="noopener noreferrer">
                {es ? "términos y condiciones" : "terms and conditions"}
              </a>
              {es ? " y el " : " and the "}
              <a href={ETHICS_URL} target="_blank" rel="noopener noreferrer">
                {es ? "código de ética" : "code of ethics"}
              </a>
              .
            </span>
          </label>
          {error ? <p className="err">{error}</p> : null}
          <button type="submit" className="btn" disabled={!hydrated}>
            {mode === "register" ? (es ? "Crear cuenta" : "Create account") : es ? "Entrar" : "Sign in"}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setMode(mode === "register" ? "login" : "register")}>
            {mode === "register" ? (es ? "Ya tengo cuenta" : "I already have an account") : es ? "Crear una cuenta" : "Create an account"}
          </button>
          <Link to="/">{es ? "Volver al inicio" : "Back home"}</Link>
        </form>
      </main>
    </Shell>
  );
}
