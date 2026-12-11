import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useLanguage } from "../LanguageContext.js";
import { OWNER } from "../data/portfolioData.js";

// ── EmailJS configuration ──────────────────────────────────────
const EMAILJS_SERVICE_ID  = process.env.REACT_APP_EMAILJS_SERVICE_ID  || "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY  = process.env.REACT_APP_EMAILJS_PUBLIC_KEY  || "YOUR_PUBLIC_KEY";

const phoneHref    = (n) => `tel:${n.replace(/\s/g, "")}`;
const whatsappHref = (n) => `https://wa.me/${n.replace(/\D/g, "")}`;

const css = `
  /* ── Contact ── */
  .contact__intro {
    font-size: clamp(17px, 1.8vw, 20px);
    line-height: 1.7;
    color: var(--text-2);
    max-width: 62ch;
    margin-bottom: clamp(32px, 4vw, 48px);
  }

  /* ── Grand bloc coloré ── */
  .contact__block {
    background: var(--accent);
    border-radius: 28px;
    padding: clamp(24px, 4vw, 56px);
  }

  .contact__grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
    gap: clamp(20px, 3vw, 32px);
    align-items: start;
  }

  .contact__info {
    background: var(--surface);
    border-radius: var(--radius);
    padding: clamp(22px, 3vw, 34px);
  }

  .contact__row {
    display: grid;
    grid-template-columns: 120px minmax(0, 1fr);
    gap: 12px;
    align-items: center;
    border-bottom: 1px solid var(--line);
    padding: 10px 0;
  }
  .contact__row:first-child { border-top: 1px solid var(--line); }

  .contact__label {
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--text-2);
  }
  .contact__value {
    display: flex;
    align-items: stretch;
    min-height: 40px;
    font-size: 16px;
    line-height: 1.5;
    color: var(--text);
    word-break: break-word;
  }
  .contact__value .link {
    display: flex;
    align-items: center;
    min-height: 40px;
  }

  .contact__socials {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 22px;
    margin-top: 14px;
  }
  .contact__socials .link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 8px 0;
    font-size: 16px;
  }

  .contact__form-wrap {
    background: var(--surface);
    border-radius: var(--radius);
    padding: clamp(22px, 3vw, 36px);
  }

  .contact__form-title {
    font-family: var(--font-display);
    font-size: clamp(22px, 2.4vw, 28px);
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--text);
    margin-bottom: 6px;
  }
  .contact__form-sub {
    font-size: 15px;
    line-height: 1.6;
    color: var(--text-2);
    margin-bottom: 22px;
  }

  .contact__form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }

  .contact__field { margin-bottom: 14px; }
  .contact__field label {
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: var(--text-2);
    margin-bottom: 6px;
  }

  .contact__field input,
  .contact__field textarea {
    width: 100%;
    min-height: 50px;
    padding: 13px 16px;
    background: var(--bg);
    border: 1px solid var(--line);
    border-radius: 14px;
    color: var(--text);
    font-family: var(--font-body);
    font-size: 16px;
    line-height: 1.5;
    transition: border-color 160ms var(--ease);
  }
  .contact__field textarea { min-height: 132px; resize: vertical; }
  .contact__field input:focus,
  .contact__field textarea:focus {
    border-color: var(--accent-text);
    box-shadow: 0 0 0 3px var(--accent-dim);
  }
  .contact__field input::placeholder,
  .contact__field textarea::placeholder { color: var(--text-2); opacity: 0.75; }

  .contact__hp {
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
  }

  .contact__alert {
    padding: 14px 16px;
    border: 1px solid var(--line);
    border-left: 4px solid var(--accent-text);
    border-radius: 14px;
    background: var(--bg);
    color: var(--text);
    font-size: 15px;
    line-height: 1.6;
    margin-bottom: 18px;
  }

  .contact__submit {
    width: 100%;
    min-height: 52px;
    padding: 13px 28px;
    background: var(--accent-text);
    color: var(--btn-fg);
    border: 1px solid var(--accent-text);
    border-radius: 999px;
    font-family: var(--font-body);
    font-size: 16px;
    font-weight: 600;
    margin-top: 4px;
    transition: background-color 160ms var(--ease), border-color 160ms var(--ease),
                transform 160ms var(--ease);
  }
  .contact__submit:hover {
    background: var(--accent);
    border-color: var(--accent);
    transform: translateY(-1px);
  }
  .contact__submit:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  .contact__note {
    margin-top: clamp(32px, 4vw, 48px);
    font-size: 15px;
    line-height: 1.7;
    color: var(--text-2);
    max-width: 65ch;
  }

  @media (max-width: 900px) {
    .contact__grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 560px) {
    .contact__form-row { grid-template-columns: 1fr; gap: 0; }
    .contact__row { grid-template-columns: 1fr; gap: 2px; align-items: start; }
    .contact__block { border-radius: 20px; padding: 18px; }
  }
`;

export default function Contact() {
  const { t } = useLanguage();
  const [status, setStatus] = useState("idle");
  const formRef = useRef(null);

  useEffect(() => {
    if (!document.getElementById("contact-css")) {
      const s = document.createElement("style");
      s.id = "contact-css"; s.textContent = css;
      document.head.appendChild(s);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const fd   = new FormData(form);
    // Honeypot anti-spam
    if (fd.get("_gotcha")) return;
    setStatus("loading");

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatus("success");
      form.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-head">
          <h2>
            {t("contact.heading")}{" "}
            <span className="section-head__accent">{t("contact.headingAccent")}</span>
          </h2>
        </div>

        <p className="contact__intro">{t("contact.intro")}</p>

        <div className="contact__block">
          <div className="contact__grid">
            {/* ── Coordonnées ── */}
            <div className="contact__info">
              <dl>
                <div className="contact__row">
                  <dt className="contact__label">{t("contact.emailLabel")}</dt>
                  <dd className="contact__value">
                    <a className="link" href={`mailto:${OWNER.email}`}>
                      {OWNER.email}
                    </a>
                  </dd>
                </div>

                <div className="contact__row">
                  <dt className="contact__label">{t("contact.phoneLabel")}</dt>
                  <dd className="contact__value">
                    <a className="link" href={phoneHref(OWNER.phone)}>
                      {OWNER.phone}
                    </a>
                  </dd>
                </div>

                <div className="contact__row">
                  <dt className="contact__label">{t("contact.whatsappLabel")}</dt>
                  <dd className="contact__value">
                    <a
                      className="link"
                      href={whatsappHref(OWNER.whatsapp)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {OWNER.whatsapp}
                    </a>
                  </dd>
                </div>

                <div className="contact__row">
                  <dt className="contact__label">{t("contact.locationLabel")}</dt>
                  <dd className="contact__value">{OWNER.location}</dd>
                </div>
              </dl>

              <div className="contact__socials">
                {OWNER.socials.github && (
                  <a href={OWNER.socials.github} target="_blank" rel="noreferrer" className="link">
                    GitHub
                  </a>
                )}
                {OWNER.socials.linkedin && (
                  <a href={OWNER.socials.linkedin} target="_blank" rel="noreferrer" className="link">
                    LinkedIn
                  </a>
                )}
                {OWNER.socials.facebook && (
                  <a href={OWNER.socials.facebook} target="_blank" rel="noreferrer" className="link">
                    Facebook
                  </a>
                )}
              </div>
            </div>

            {/* ── Formulaire ── */}
            <div className="contact__form-wrap">
              <h3 className="contact__form-title">{t("contact.formTitle")}</h3>
              <p className="contact__form-sub">
                {t("contact.formSub")} {OWNER.email}
              </p>

              {status === "success" && (
                <div className="contact__alert" role="status">
                  {t("contact.successAlert")}
                </div>
              )}
              {status === "error" && (
                <div className="contact__alert" role="alert">
                  {t("contact.errorAlert")} {OWNER.email}.
                </div>
              )}

              <form ref={formRef} onSubmit={handleSubmit} noValidate>
                <input type="text" name="_gotcha" className="contact__hp"
                  tabIndex={-1} autoComplete="off" aria-hidden="true" />

                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="c-name">{t("contact.nameLabel")}</label>
                    <input id="c-name" name="name" type="text" required
                      placeholder={t("contact.namePlaceholder")} autoComplete="name"
                      disabled={status === "loading"} />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="c-email">{t("contact.emailLabelForm")}</label>
                    <input id="c-email" name="email" type="email" required
                      placeholder={t("contact.emailPlaceholder")} autoComplete="email"
                      disabled={status === "loading"} />
                  </div>
                </div>

                <div className="contact__form-row" style={{ marginTop: 14 }}>
                  <div className="contact__field">
                    <label htmlFor="c-phone">{t("contact.phoneLabelForm")}</label>
                    <input id="c-phone" name="phone" type="tel"
                      placeholder={t("contact.phonePlaceholder")} autoComplete="tel"
                      disabled={status === "loading"} />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="c-subject">{t("contact.subjectLabel")}</label>
                    <input id="c-subject" name="subject" type="text" required
                      placeholder={t("contact.subjectPlaceholder")}
                      disabled={status === "loading"} />
                  </div>
                </div>

                <div className="contact__field" style={{ marginTop: 14 }}>
                  <label htmlFor="c-message">{t("contact.messageLabel")}</label>
                  <textarea id="c-message" name="message" required
                    placeholder={t("contact.messagePlaceholder")}
                    disabled={status === "loading"} />
                </div>

                <button
                  type="submit"
                  className="contact__submit"
                  disabled={status === "loading"}
                >
                  {status === "loading"
                    ? t("contact.submitLoading")
                    : status === "success"
                      ? t("contact.submitSuccess")
                      : t("contact.submitIdle")}
                </button>
              </form>
            </div>
          </div>
        </div>

        <p className="contact__note">
          © {new Date().getFullYear()}{" "}
          <a href={OWNER.socials.github} target="_blank" rel="noreferrer" className="link">
            {OWNER.fullName}
          </a>{" "}
          — {t("contact.footer")}
        </p>
      </div>
    </section>
  );
}
