import { FormEvent, useEffect, useRef, useState } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { Send, X } from "lucide-react";
import { guideReply, type GuideMood, type GuideTarget } from "@/lib/guide";
import { useI18n } from "@/lib/i18n";
import { isSection } from "@/lib/sections";

type Line = { id: string; role: "user" | "guide"; text: string; target?: GuideTarget };

const chips = ["destinos", "planeta", "agenda", "asesores", "tienda", "planes"] as const;

export function Nuvira() {
  const { lang } = useI18n();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [mood, setMood] = useState<GuideMood>("wave");
  const [hint, setHint] = useState("");
  const [text, setText] = useState("");
  const [lines, setLines] = useState<Line[]>([]);
  const logRef = useRef<HTMLDivElement>(null);
  const es = lang === "es";

  useEffect(() => {
    const id = window.setTimeout(() => setMood("idle"), 2400);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const section = pathname.replace(/^\//, "");
    if (!isSection(section) || open) return;
    setMood("point");
    setHint(es ? `Sección: ${section}` : `Section: ${section}`);
    const id = window.setTimeout(() => {
      setMood("idle");
      setHint("");
    }, 1800);
    return () => window.clearTimeout(id);
  }, [pathname, es, open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [lines, open]);

  const go = (target: GuideTarget) => {
    setMood("point");
    if (target.kind === "section") {
      void navigate({ to: "/$section", params: { section: target.id } });
    } else {
      void navigate({ to: "/politicas/$slug", params: { slug: target.slug } });
    }
    setOpen(false);
  };

  const ask = (value: string) => {
    const clean = value.trim();
    if (!clean) return;
    const answer = guideReply(clean, lang);
    setLines((current) => [
      ...current,
      { id: crypto.randomUUID(), role: "user", text: clean },
      { id: crypto.randomUUID(), role: "guide", text: answer.text, target: answer.target },
    ]);
    setText("");
    setMood("think");
    window.setTimeout(() => setMood(answer.mood), 420);
  };

  const send = (event: FormEvent) => {
    event.preventDefault();
    ask(text);
  };

  return (
    <div className={`nuvira mood-${mood}`}>
      {open ? (
        <section className="nuvira-panel" data-mood={mood} aria-label={es ? "Chat con Nuvira" : "Chat with Nuvira"}>
          <header>
            <div>
              <strong>Nuvira</strong>
              <p>{es ? "Guía de la demo. No es una persona en línea." : "Demo guide. Not a person online."}</p>
            </div>
            <button type="button" className="icon-btn" aria-label={es ? "Cerrar chat de Nuvira" : "Close Nuvira chat"} onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </header>
          <div className="nuvira-log" ref={logRef}>
            {lines.length === 0 ? (
              <p className="bubble">
                {es
                  ? "Hola, soy Nuvira. Dime qué buscas y te llevo a esa parte de Gateworld."
                  : "Hi, I’m Nuvira. Tell me what you’re looking for and I’ll take you there."}
              </p>
            ) : null}
            {lines.map((line) => (
              <div key={line.id} className={`bubble ${line.role === "user" ? "mine" : ""}`}>
                {line.text}
                {line.target ? (
                  <button type="button" className="btn btn-soft nuvira-go" onClick={() => go(line.target!)}>
                    {es ? "Llévame" : "Take me there"}
                  </button>
                ) : null}
              </div>
            ))}
          </div>
          <div className="nuvira-chips">
            {chips.map((id) => (
              <button key={id} type="button" className="chip" onClick={() => ask(id)}>
                {id}
              </button>
            ))}
          </div>
          <form onSubmit={send}>
            <label className="search">
              <span className="sr-only">{es ? "Pregunta para Nuvira" : "Question for Nuvira"}</span>
              <input value={text} onChange={(event) => setText(event.target.value)} placeholder={es ? "¿Dónde está la agenda?" : "Where is the agenda?"} />
            </label>
            <button type="submit" className="btn" aria-label={es ? "Enviar" : "Send"}>
              <Send size={16} />
            </button>
          </form>
        </section>
      ) : null}
      <button
        type="button"
        className="nuvira-toggle"
        aria-expanded={open}
        aria-label={es ? "Abrir chat con Nuvira, la guía" : "Open chat with Nuvira, the guide"}
        onClick={() => {
          setOpen((value) => !value);
          setMood(open ? "idle" : "happy");
          setHint("");
        }}
      >
        {hint && !open ? <span className="nuvira-hint">{hint}</span> : null}
        <img className={`nuvira-figure mood-${mood}`} src="/brand/nuvira.png" alt="" width={112} height={112} />
      </button>
    </div>
  );
}

export function LogoBoot() {
  const [on, setOn] = useState(() => {
    if (typeof sessionStorage === "undefined") return true;
    if (sessionStorage.getItem("gw-boot")) return false;
    sessionStorage.setItem("gw-boot", "1");
    return true;
  });
  useEffect(() => {
    if (!on) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(() => setOn(false), reduce ? 350 : 1900);
    return () => window.clearTimeout(id);
  }, [on]);
  if (!on) return null;
  return (
    <div className="boot" role="presentation">
      <span className="boot-stack">
        <img className="boot-ghost" src="/brand/logo.png" alt="" />
        <img className="boot-logo" src="/brand/logo.png" alt="" />
      </span>
    </div>
  );
}
