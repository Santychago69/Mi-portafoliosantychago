// src/components/Contacto.jsx
import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { useForm, ValidationError } from "@formspree/react";
import ReCAPTCHA from "react-google-recaptcha";

const FORMSPREE_FORM_ID = "mvgdogdd";

const SITE_KEY =
  import.meta.env.VITE_RECAPTCHA_SITE_KEY;

export default function Contacto() {
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);
  const [captchaToken, setCaptchaToken] = useState("");
  const recaptchaRef = useRef(null);

  const hasSiteKey = Boolean(SITE_KEY);
  const isDev = Boolean(import.meta.env.DEV);

  // (Opcional) Log para verificar que llega la key
  if (isDev) {
    // eslint-disable-next-line no-console
    console.log("SITE_KEY:", SITE_KEY || "(vacía)");
  }

  const onCaptchaChange = (token) => {
    setCaptchaToken(token || "");
    if (isDev) {
      // eslint-disable-next-line no-console
      console.log("[reCAPTCHA] token:", token);
    }
  };

  const onSubmit = (e) => {
    const mustRequireCaptcha = hasSiteKey || !isDev;
    if (mustRequireCaptcha && !captchaToken) {
      e.preventDefault();
      alert("Por favor, marca el reCAPTCHA antes de enviar.");
      return;
    }
  };

  // ✅ Limpia el captcha y el token SOLO cuando succeeded pasa a true
  useEffect(() => {
    if (state.succeeded) {
      if (recaptchaRef.current) recaptchaRef.current.reset();
      setCaptchaToken("");
    }
  }, [state.succeeded]);

  // Ahora el render es puro: no hay setState aquí
  if (state.succeeded) {
    return <Ok>¡Gracias! Recibí tu mensaje. Te responderé pronto.</Ok>;
  }

  return (
    <Box id="contacto">
      <h2 className="titulo">Contacto</h2>

      {!hasSiteKey && (
        <Warn>
          ⚠️ No se encontró <code>VITE_RECAPTCHA_SITE_KEY</code>.  
          En <b>desarrollo</b>, crea <code>.env.local</code> y reinicia el server.  
          En <b>Vercel</b>, añádela en Settings → Environment Variables y redeploy.
        </Warn>
      )}

      <form
        onSubmit={(e) => {
          onSubmit(e);
          if (!e.defaultPrevented) handleSubmit(e);
        }}
        className="form"
        autoComplete="on"
      >
        <div className="grid">
          <label className="field">
            <span>Nombre</span>
            <input id="nombre" name="nombre" required />
          </label>

          <label className="field">
            <span>Email</span>
            <input id="email" name="email" type="email" required />
          </label>
        </div>

        <label className="field">
          <span>Asunto</span>
          <input id="subject" name="subject" required />
        </label>

        <label className="field">
          <span>Mensaje</span>
          <textarea id="message" name="message" rows={6} required />
        </label>

        {/* Campo oculto para enviar el token a Formspree */}
        <input type="hidden" name="g-recaptcha-response" value={captchaToken} />

        <div className="captchaRow">
          {hasSiteKey ? (
            <ReCAPTCHA
              ref={recaptchaRef}
              sitekey={SITE_KEY}
              theme="dark"
              onChange={onCaptchaChange}
            />
          ) : (
            <small style={{ opacity: 0.7 }}>
              (Sin reCAPTCHA en dev porque no hay SITE_KEY)
            </small>
          )}
        </div>

        <ValidationError prefix="Email" field="email" errors={state.errors} />
        <ValidationError prefix="Message" field="message" errors={state.errors} />

        <button
          className="btn"
          type="submit"
          disabled={state.submitting || (hasSiteKey && !captchaToken)}
          aria-disabled={state.submitting || (hasSiteKey && !captchaToken)}
        >
          {state.submitting ? "Enviando…" : "Enviar mensaje"}
        </button>
      </form>
    </Box>
  );
}

/* Estilos */
const Box = styled.section`
  max-width: 900px;
  margin: 80px auto;
  background: #181818;
  color: #fff;
  padding: 24px 28px;
  border-radius: 0.7rem;
  .titulo { font-size: clamp(22px, 2.6vw, 30px); margin: 0 0 14px; }
  .form { display: grid; gap: 14px; }
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 12px; }
  .field { display: grid; gap: 6px; }
  input, textarea {
    background: #101010; color: #eaeaea; border: 1px solid #2a2a2a;
    border-radius: 8px; padding: 10px 12px; outline: none;
  }
  input:focus, textarea:focus { border-color: #40c9ff; }
  .captchaRow { margin: 8px 0 4px; }
  .btn {
    margin-top: 6px; width: 100%;
    background: linear-gradient(90deg, #e81cff, #40c9ff);
    color: #091016; border: none; border-radius: 10px;
    padding: 12px 16px; font-weight: 700; cursor: pointer;
  }
  .btn[disabled] { opacity: .6; cursor: not-allowed; }
  @media (max-width: 900px){ .grid { grid-template-columns: 1fr; } }
`;

const Ok = styled.div`
  max-width: 900px; margin: 80px auto; padding: 24px 28px;
  border-radius: 12px; background:#102016; color:#d7ffe6; border:1px solid #1f6f52;
`;

const Warn = styled.div`
  margin: 0 0 12px;
  background: #2a1b2a;
  border: 1px solid #7a2c7a;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 14px;
`;
