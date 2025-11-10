// src/components/Contacto.jsx
import React from "react";
import styled from "styled-components";
import { useForm, ValidationError } from "@formspree/react";

// Usa tu ID real de Formspree
const FORMSPREE_FORM_ID = "mvgdogdd";

export default function Contacto() {
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);

  return (
    <Box id="contacto">
      <h2 className="titulo">Contacto</h2>

      {state.succeeded ? (
        <div className="ok">¡Listo! Recibí tu mensaje. Te respondo pronto.</div>
      ) : (
        <form onSubmit={handleSubmit} className="form" autoComplete="on">
          {/* Honeypot anti-spam (campo oculto que los bots suelen llenar) */}
          <input type="text" name="company" tabIndex="-1" autoComplete="off" className="hp" />

          <div className="grid">
            <label className="field">
              <span>Nombre</span>
              <input
                id="nombre"
                name="nombre"
                type="text"
                placeholder="Tu nombre"
                required
              />
            </label>

            <label className="field">
              <span>Email</span>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="tucorreo@correo.com"
                required
              />
            </label>
          </div>

          <label className="field">
            <span>Asunto</span>
            <input
              id="subject"
              name="subject"
              type="text"
              placeholder="Ej. Cotización de sitio web"
              required
            />
          </label>

          <label className="field">
            <span>Mensaje</span>
            <textarea
              id="message"
              name="message"
              rows={6}
              placeholder="Cuéntame brevemente qué necesitas…"
              required
            />
          </label>

          {/* Errores de Formspree */}
          <ValidationError prefix="Email" field="email" errors={state.errors} />
          <ValidationError prefix="Message" field="message" errors={state.errors} />

          <button className="btn" type="submit" disabled={state.submitting}>
            {state.submitting ? "Enviando…" : "Enviar mensaje"}
          </button>

          <a
            className="alt"
            href="mailto:tu-correo@dominio.com?subject=Contacto%20desde%20portafolio"
          >
            o escríbeme por correo →
          </a>
        </form>
      )}
    </Box>
  );
}

const Box = styled.section`
  background: #181818;
  color: #fff;
  border-radius: 0.7rem;
  padding: 24px 28px;
  width: 100%;
  /* 🔹 Estas tres líneas centran y limitan el ancho */
  max-width: 900px;      /* ancho máximo */
  margin: 200px auto;     /* centrado horizontal + espacio arriba */
  width: 100%;           /* el 100% hasta que llegue al max-width */

  /* sombra opcional para separarlo visualmente */
  box-shadow: 0 0 25px rgba(64, 201, 255, 0.15),
              0 0 45px rgba(232, 28, 255, 0.1);

  .titulo{
    font-size: clamp(22px, 2.8vw, 36px);
    font-weight: 800;
    text-transform: uppercase;
    margin-bottom: 16px;
    letter-spacing: .5px;
  }

  .form{ display: grid; gap: 14px; }
  .grid{
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .field{ display: grid; gap: 6px; }
  .field span{ font-size: 13px; opacity: .9; }

  input, textarea{
    background: rgba(255,255,255,.06);
    border: 1px solid rgba(255,255,255,.12);
    color: #fff;
    border-radius: 10px;
    padding: 10px 12px;
    outline: none;
    transition: border .15s ease, box-shadow .15s ease, background .15s ease;
  }
  input:focus, textarea:focus{
    border-color: #40c9ff;
    box-shadow: 0 0 0 3px rgba(64,201,255,.15);
    background: rgba(255,255,255,.08);
  }

  .btn{
    margin-top: 6px;
    border: 1px solid rgba(255,255,255,.2);
    background: linear-gradient(90deg, #e81cff 0%, #40c9ff 100%);
    color: #0b0b0b;
    font-weight: 800;
    border-radius: 12px;
    padding: 12px 16px;
    cursor: pointer;
    transition: transform .15s ease, box-shadow .15s ease, opacity .15s;
  }
  .btn:disabled{ opacity: .7; cursor: not-allowed; }
  .btn:hover{ transform: translateY(-1px); box-shadow: 0 10px 24px rgba(0,0,0,.35); }

  .ok{
    background: rgba(64,201,255,.1);
    border: 1px solid rgba(64,201,255,.35);
    color: #dff7ff;
    padding: 14px 16px;
    border-radius: 10px;
  }

  .alt{
    margin-top: 4px;
    font-size: 14px;
    color: #40c9ff;
    text-decoration: none;
    width: fit-content;
  }
  .alt:hover{ color: #e81cff; text-decoration: underline; }

  /* honeypot oculto */
  .hp{ position: absolute; left: -10000px; top: -10000px; }

  @media (max-width: 900px){
    .grid{ grid-template-columns: 1fr; }
  }
`;
