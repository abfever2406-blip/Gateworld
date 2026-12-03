import { FormEvent, useEffect, useRef, useState } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Send, X } from "lucide-react";
import { guideReply, type GuideMood, type GuideTarget } from "@/lib/guide";
import { buildItinerary } from "@/lib/chat";
import { useI18n } from "@/lib/i18n";
import { isSection } from "@/lib/sections";
import { useStore } from "@/lib/store";

type Line = { id: string; role: "user" | "guide"; text: string; target?: GuideTarget };

const chips = ["cancún", "itinerario", "tienda", "planeta", "asesores", "planes"] as const;

export function Nuvira() {
  const { lang } = useI18n();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const sessionEmail = useStore((s) => s.sessionEmail);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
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
    if (target.kind === "section" && !sessionEmail) {
      void navigate({ to: "/login" });
      setOpen(false);
      return;
    }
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
    const signed = !!useStore.getState().sessionEmail;
    let answer = guideReply(clean, lang);
    if (/itinerario|itinerary/.test(clean.toLowerCase())) {
      answer = {
        mood: "happy",
        target: { kind: "section", id: "agenda" },
        text: signed
          ? buildItinerary(useStore.getState().trips, lang, "Nuvira")
          : es
            ? "Para armarte el itinerario primero entra y acepta los términos. Tu agenda se guarda con la cuenta, en este navegador."
            : "Sign in and accept the terms so I can build the itinerary. Your agenda stays with the account, in this browser.",
      };
    }
    const userLine: Line = { id: crypto.randomUUID(), role: "user", text: clean };
    const guideLine: Line = { id: crypto.randomUUID(), role: "guide", text: answer.text, target: answer.target };
    setLines((current) => [...current, userLine]);
    setText("");
    setMood("think");
    window.setTimeout(() => {
      setLines((current) => [...current, guideLine]);
      setMood(answer.mood);
    }, 460);
  };

  const send = (event: FormEvent) => {
    event.preventDefault();
    ask(text);
  };

  return (
    <div className={`nuvira mood-${mood}`}>
      <AnimatePresence>
      {open ? (
        <motion.section
          key="nuvira-chat"
          className="nuvira-panel"
          data-mood={mood}
          aria-label={es ? "Chat con Nuvira" : "Chat with Nuvira"}
          initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: reduce ? 0.01 : 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <header>
            <div>
              <strong>Nuvira</strong>
              <p>{es ? "Ave guía. Te llevo por Gateworld y armo tu itinerario." : "Guide bird. I walk you through Gateworld and build your itinerary."}</p>
            </div>
            <button type="button" className="icon-btn" aria-label={es ? "Cerrar chat de Nuvira" : "Close Nuvira chat"} onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </header>
          <div className="nuvira-log" ref={logRef}>
            {lines.length === 0 ? (
              <p className="bubble">
                {es
                  ? "Hola, soy Nuvira. Pregúntame por un destino, tu itinerario o la tienda y te llevo."
                  : "Hi, I’m Nuvira. Ask about a place, your itinerary or the shop and I’ll take you there."}
              </p>
            ) : null}
            {lines.map((line) => (
              <div key={line.id} className={`bubble ${line.role === "user" ? "mine" : ""}`}>
                {line.text}
                {line.target ? (
                  <button type="button" className="btn btn-soft nuvira-go" onClick={() => go(line.target!)}>
                    {!sessionEmail && line.target.kind === "section" ? (es ? "Entrar" : "Sign in") : es ? "Llévame" : "Take me there"}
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
        </motion.section>
      ) : null}
      </AnimatePresence>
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
        <img className={`nuvira-figure mood-${mood}`} src="/brand/nuvira.png" alt="" width={188} height={188} />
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
