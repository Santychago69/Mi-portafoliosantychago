import React from "react";
import styled from "styled-components";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <Wrap>
      <div className="inner">
        {/* Col 1 */}
        <div className="brand">
          <h3>Santiago.dev</h3>
          <p>Desarrollo web, ciberseguridad e infraestructura.</p>
        </div>

        {/* Col 2 */}
        <nav className="links">
          <h4>Secciones</h4>
          <a href="#about">Servicios</a>
          <a href="#certificaciones">Certificaciones</a>
          <a href="#stack">Tecnologías</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#contacto">Contacto</a>
        </nav>

        {/* Col 3 */}
        <div className="contact">
          <h4>Contacto</h4>
          <a href="mailto:tu-correo@dominio.com">Santiago1994pl21ägmail.com</a>
          <div className="social">
            {/* puedes poner tus URLs reales */}
            <a href="https://github.com/tuusuario" target="_blank" rel="noreferrer" aria-label="GitHub">
              {/* GitHub SVG minimal */}
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.92 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.16 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.64.24 2.86.12 3.16.77.84 1.24 1.91 1.24 3.22 0 4.6-2.81 5.61-5.49 5.91.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/santiago-eduardo-jaramillo-olvera-a22a2578/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zM8 8h3.8v2.2h.05C12.5 8.9 14 7.8 16.4 7.8 21 7.8 22 10.8 22 15.1V24h-4v-7.6c0-1.8-.03-4.1-2.5-4.1-2.5 0-2.9 1.9-2.9 4v7.7H8V8z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div className="bottom">
        <a className="top" href="#root">↑ Arriba</a>
        <span>© {year} Santiago Jaramillo. Todos los derechos reservados.</span>
      </div>
    </Wrap>
  );
}

const Wrap = styled.footer`
  width: 100%;
  background: #181818;
  color: #fff;
  padding: 40px 0;
  box-shadow: 0 0 25px rgba(64, 201, 255, 0.15), 0 0 45px rgba(232, 28, 255, 0.10);

  .inner {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 24px;
    display: grid;
    grid-template-columns: 2fr 1fr 1.2fr;
    gap: 22px;
  }

  h3 {
    margin: 0 0 6px;
    font-size: 20px;
    font-weight: 800;
  }
  h4 {
    margin: 0 0 10px;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: .3px;
  }

  .links,
  .contact {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  a {
    color: #cfefff;
    text-decoration: none;
    font-size: 14px;
    opacity: 0.95;
  }

  a:hover {
    color: #40c9ff;
    text-decoration: underline;
  }

  .social {
    display: flex;
    gap: 12px;
    margin-top: 6px;
  }

  .social a {
    color: #cfefff;
  }

  .social a:hover {
    color: #e81cff;
  }

  .bottom {
    max-width: 1100px;
    margin: 22px auto 0 auto;
    padding-top: 14px;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    font-size: 13px;
    opacity: 0.9;
    padding: 0 24px;
  }

  .top {
    text-decoration: none;
    color: #40c9ff;
  }

  .top:hover {
    color: #e81cff;
  }

  @media (max-width: 900px) {
    .inner {
      grid-template-columns: 1fr;
    }
    .bottom {
      flex-direction: column;
      align-items: flex-start;
    }
  }
`;
