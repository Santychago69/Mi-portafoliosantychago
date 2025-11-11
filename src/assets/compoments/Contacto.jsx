// src/components/Contacto.jsx
import React, { useState, useRef } from "react";
import styled from "styled-components";
import { useForm, ValidationError } from "@formspree/react";
import ReCAPTCHA from "react-google-recaptcha";

const FORMSPREE_FORM_ID = "mvgdogdd"; // <-- tu ID
const SITE_KEY = import.meta.env.RECAPTCHA_SITE; // <-- de Vercel

export default function Contacto() {
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);
  const [captchaToken, setCaptchaToken] = useState("");
  const recaptchaRef = useRef(null);

  const onCaptchaChange = (token) => setCaptchaToken(token || "");

  const onSubmit = async (e) => {
    if (!captchaToken) {
      e.preventDefault();
      alert("Por favor, confirma el reCAPTCHA.");
      return;
    }
    // Deja que Formspree procese
  };

  // Mensaje de éxito y reset visual
  if (state.succeeded) {
    // Limpia el captcha para siguientes envíos
    if (recaptchaRef.current) recaptchaRef.current.reset();
    setCaptchaToken("");
    return <Ok>¡Gracias! Recibí tu mensaje. Te responderé pronto.</Ok>;
  }

  return (
    <Box id="contacto">
      <h2 className="titulo">Contacto</h2>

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

        {/* Campo oculto con el token para Formspree */}
        <input type="hidden" name="g-recaptcha-response" value={captchaToken} />

        <div className="captchaRow">
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey={SITE_KEY}
            onChange={onCaptchaChange}
          />
        </div>

        <ValidationError prefix="Email" field="email" errors={state.errors} />
        <ValidationError prefix="Message" field="message" errors={state.errors} />

        <button className="btn" type="submit" disabled={state.submitting || !captchaToken}>
          {state.submitting ? "Enviando…" : "Enviar mensaje"}
        </button>
      </form>
    </Box>
  );
}

/* Estilos mínimos (adapta a tu tema) */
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
