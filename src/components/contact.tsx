import { useState } from "react";
import { socialLinks } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { SectionIcon } from "@/components/ui";
import { SocialIcon } from "@/components/shell";

export function Contact() {
  const { t } = useI18n();
  const addContact = useStore((s) => s.addContact);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState(false);

  const submit = () => {
    if (name.trim().length < 2) return setError(t("contactErrName"));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError(t("contactErrEmail"));
    if (message.trim().length < 10) return setError(t("contactErrMsg"));
    addContact({
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      at: new Date().toISOString(),
    });
    setError("");
    setOk(true);
    setMessage("");
  };

  return (
    <section id="contacto" className="section section-alt">
      <div className="contact-grid">
        <div>
          <h2><SectionIcon name="contacto" />{t("contactTitle")}</h2>
          <p>{t("contactLead")}</p>
          <div className="socials" style={{ marginTop: "0.8rem" }}>
            {socialLinks.map((item) => (
              <a
                key={item.id}
                className="icon-btn"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
              >
                <SocialIcon id={item.id} />
              </a>
            ))}
          </div>
        </div>
        <form
          className="field"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <label>
            {t("contactName")}
            <input value={name} placeholder={t("contactNamePh")} onChange={(e) => setName(e.target.value)} required minLength={2} />
          </label>
          <label>
            {t("contactEmail")}
            <input type="email" value={email} placeholder={t("contactEmailPh")} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label>
            {t("contactMsg")}
            <textarea value={message} placeholder={t("contactMsgPh")} onChange={(e) => setMessage(e.target.value)} required minLength={10} />
          </label>
          {error ? <p className="err">{error}</p> : null}
          {ok ? <p className="ok">{t("contactOk")}</p> : null}
          <button type="submit" className="btn">
            {t("contactSend")}
          </button>
        </form>
      </div>
    </section>
  );
}
