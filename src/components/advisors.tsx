import { FormEvent, useState } from "react";
import { Mail, Phone, Send, X } from "lucide-react";
import { advisors, findAdvisor, tx } from "@/lib/content";
import { assistantReply, buildItinerary } from "@/lib/chat";
import { useI18n } from "@/lib/i18n";
import { useStore, type ChatMessage } from "@/lib/store";
import { Reveal, SectionIcon } from "@/components/ui";

export function Advisors() {
  const { t, lang } = useI18n();
  const openChat = useStore((s) => s.openChat);
  const pushMessage = useStore((s) => s.pushMessage);
  const sendItinerary = (advisorId: string, advisorName: string) => {
    openChat(advisorId);
    pushMessage(advisorId, {
      id: crypto.randomUUID(),
      role: "assistant",
      text: buildItinerary(useStore.getState().trips, lang, advisorName),
      at: new Date().toISOString(),
    });
  };
  return (
    <section id="asesores" className="section section-alt">
      <div className="section-head">
        <h2><SectionIcon name="asesores" />{t("advTitle")}</h2>
        <p>{t("advLead")}</p>
      </div>
      <div className="advisor-grid">
        {advisors.map((advisor) => (
          <Reveal key={advisor.id}>
            <article className="advisor plain-card">
              <div className="avatar-frame">
                <img src={`/media/advisors/${advisor.id}.jpg`} alt="" width={96} height={96} />
              </div>
              <h3>{advisor.name}</h3>
              <p className={advisor.available ? "status" : "status busy"}>
                <i />
                {advisor.available ? t("advAvailable") : t("advBusy")}
              </p>
              <p className="muted advisor-role">
                {t("advSpecialty")}: {tx(lang, advisor.specialty)}
              </p>
              <p className="advisor-bio">{tx(lang, advisor.bio)}</p>
              <div className="advisor-contact">
                <a href={`mailto:${advisor.email}?subject=Gateworld`}>{advisor.email}</a>
                <span>
                  <Phone size={14} aria-hidden="true" /> {advisor.phone}
                </span>
              </div>
              <div className="actions" style={{ justifyContent: "center" }}>
                <a className="btn btn-soft" href={`mailto:${advisor.email}?subject=Gateworld`}>
                  <Mail size={16} aria-hidden="true" />
                  {t("advMail")}
                </a>
                <button type="button" className="btn" onClick={() => openChat(advisor.id)}>
                  {t("advChat")}
                </button>
                <button type="button" className="btn btn-soft" onClick={() => sendItinerary(advisor.id, advisor.name)}>
                  {t("advItinerary")}
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ChatDock() {
  const { t, lang } = useI18n();
  const open = useStore((s) => s.chatOpen);
  const advisorId = useStore((s) => s.activeAdvisorId);
  const closeChat = useStore((s) => s.closeChat);
  const threads = useStore((s) => s.threads);
  const trips = useStore((s) => s.trips);
  const pushMessage = useStore((s) => s.pushMessage);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const advisor = advisorId ? findAdvisor(advisorId) : undefined;
  if (!open || !advisor) return null;
  const messages = threads[advisor.id] ?? [];

  const send = async (event?: FormEvent) => {
    event?.preventDefault();
    const value = text.trim();
    if (!value || busy) return;
    const mine: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      text: value,
      at: new Date().toISOString(),
    };
    pushMessage(advisor.id, mine);
    setText("");
    setBusy(true);
    const answer = await assistantReply({
      lang,
      advisor,
      text: value,
      historyLength: messages.length,
      trips,
    });
    pushMessage(advisor.id, {
      id: crypto.randomUUID(),
      role: "assistant",
      text: answer,
      at: new Date().toISOString(),
    });
    setBusy(false);
  };

  return (
    <aside className="chat" aria-label={t("chatTitle")}>
      <header>
        <div>
          <strong>{advisor.name}</strong>
          <div className="muted" style={{ fontSize: "0.85rem" }}>
            {tx(lang, advisor.specialty)} · {advisor.available ? t("advAvailable") : t("advBusy")}
          </div>
          <div className="badge">{t("chatAuto")}</div>
        </div>
        <button type="button" className="icon-btn" aria-label={t("chatClose")} onClick={closeChat}>
          <X size={18} />
        </button>
      </header>
      <div className="chat-log" aria-live="polite">
        {messages.length === 0 ? <p className="muted">{t("chatAuto")}</p> : null}
        {messages.map((message) => (
          <div key={message.id} className={`bubble ${message.role === "user" ? "mine" : ""}`}>
            <strong>{message.role === "user" ? t("chatYou") : t("chatBot")}</strong>
            <div>{message.text}</div>
            <small>
              {new Date(message.at).toLocaleTimeString(lang === "es" ? "es-MX" : "en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
              {message.role === "user" ? ` · ${t("chatSent")}` : ""}
            </small>
          </div>
        ))}
      </div>
      <form onSubmit={send}>
        <label className="search">
          <span className="muted">{t("chatPh")}</span>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t("chatPh")} />
        </label>
        <button type="submit" className="btn" disabled={busy || !text.trim()} aria-label={t("chatSend")}>
          <Send size={16} aria-hidden="true" />
        </button>
      </form>
    </aside>
  );
}
