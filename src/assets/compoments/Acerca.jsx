import React from 'react'
import styled from 'styled-components';
import javalogo from './imagenes/javascript.png'

export const Acerca = () => {
  return (
    <StyledWrapper>
    <div className="parent" id='about'>
 <div className="div1">
  <div className="conten1">
    <h1 className="titulo">Servicios</h1>

    <div className="services-grid">
      <div className="service-card">
        <h3>Desarrollo web</h3>
        <p>
          Diseño y construyo sitios y aplicaciones modernas con React, Vite y Tailwind,
          priorizando rendimiento, accesibilidad y SEO.
        </p>
        <p>
          Implemento UI limpia, responsive y mantenible, integrando APIs y
          despliegues automatizados.
        </p>
      </div>

      <div className="service-card">
        <h3>Soporte técnico & videovigilancia</h3>
        <p>
          Instalación y mantenimiento de redes, cámaras IP y NVR/DVR; diagnóstico
          y hardening de equipos y servidores.
        </p>
        <p>
          Trabajo alineado a buenas prácticas y controles de ciberseguridad
          (ISO/IEC 27001), desde gestión de riesgos hasta protección de datos.
        </p>
      </div>
    </div>
  </div>
</div>

    <div className="div2"> 
    <div className="conten1">
       <h2 className="titulo-stack">Tecnologías & Herramientas</h2>
       <div className="stack-grid">
      <section className="stack-group">
        <h3 className="group-title">Frontend</h3>
        <div className="chips">
          <span className="chip">React</span>
          <span className="chip">Vite</span>
          <span className="chip">Tailwind CSS</span>
          <span className="chip">Styled Components</span>
          <span className="chip">Framer Motion</span>
          <span className="chip">JavaScript (ES6+)</span>
          <span className="chip">HTML5</span>
          <span className="chip">CSS3</span>
        </div>
      </section>

      <section className="stack-group">
        <h3 className="group-title">Backend</h3>
        <div className="chips">
          <span className="chip">Node.js</span>
          <span className="chip">Express</span>
          <span className="chip">Firebase</span>
          <span className="chip">REST APIs</span>
          <span className="chip">SQL</span>
          <span className="chip">Linux</span>
        </div>
      </section>
    </div>
</div>
    </div>
    <div className="div3"> 
    <div className="conten1">
    <h2 className="titulo-exp">Experiencia Profesional</h2>
    <div className="timeline">
      <div className="job">
        <h3>Secretaría de Seguridad Pública — C4 San Juan del Río</h3>
        <span className="periodo">2022 – Actualidad</span>
      </div>
   
    </div>
</div>
    </div>
    <div className="div4">
    <div className="conten1">
     <h2 className="titulo-cert">Certificaciones</h2>
    <ul className="cert-list">
      <li>
        <strong>ISO/IEC 27001 Foundation</strong> — 
         Emitido por Certiprof (Octubre 2025).
        Gestión de la seguridad de la información, controles y ciclo PHVA.
      </li>
      <li>
        <strong>Curso de Ciberseguridad en Infraestructuras Críticas</strong> — 
          Emitido por Certiprof (Octubre 2024).
        Protección de sistemas SCADA, redes y gestión de incidentes.
      </li>
      <li>
        <strong>Certificación en Redes Cisco (CCNA Nivel 3)</strong> — 
          Emitido por Cisco (Agosto 2019).
        Configuración de VLANs, NAT, ACLs y seguridad en switches y routers.
      </li>
     <li>
  <strong>Google Cybersecurity Professional Certificate</strong> — 
  Emitido por Google / Coursera (Octubre 2024). 
  Formación integral en ciberseguridad: gestión de riesgos, redes, Linux, SQL, SIEM, 
  detección de intrusiones y automatización con Python. 
  Enfoque práctico con ocho módulos orientados a roles iniciales en ciberseguridad, 
  alineado con los estándares ISO/IEC 27001.
</li>

    </ul>
</div> 
</div>
    </div>
    </StyledWrapper>
  )
}

  const StyledWrapper = styled.div`
.parent {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(3, 1fr);
  grid-column-gap: 30px;
  grid-row-gap: 50px;
  height: 100vh; /* Para que el grid ocupe toda la altura del viewport */
  padding: 50px;
}

.div1, .div2, .div3, .div4 {
  --background: linear-gradient(-45deg, #e81cff 0%, #40c9ff 100%);
 padding: 10px;
 border-radius: 1rem;
 overflow: visible;
 background: #f7ba2b;
 background: var(--background);
 position: relative;
 z-index: 1;
 box-shadow: 0 0 15px 5px rgba(232, 28, 255, 0.6), 0 0 30px 10px rgba(64, 201, 255, 0.4); /* Sombra de color */
}

.div1 {
  grid-area: 1 / 1 / 2 / 3;
  background-color: #00000; /* Rojo claro */
}

/* Específico para el DIV1: columna, arriba e izquierda */
.div1 .conten1{
  display:flex;
  flex-direction:column;
  align-items:stretch;         /* ocupa todo el ancho */
  justify-content:flex-start;  /* contenido arriba */
  text-align:left;
  color:#fff;
  padding:24px 28px;           /* respiración interior */
  gap:14px;                    /* separación entre elementos */
}

/* Título de la sección */
.div1 .titulo{
  display:block;
  width:100%;
  font-size:clamp(26px,3vw,48px);
  font-weight:900;
  margin:0 0 12px 0;
  letter-spacing:1px;
  text-transform:uppercase;
  color:#fff;
  line-height:1.1;
}
.services-grid{
  display:grid;
  grid-template-columns:repeat(2, minmax(0,1fr));
  gap:18px;
  width:100%;
}
  /* Tarjeta de servicio ocupa todo el ancho de su celda */
.service-card{
  width:100%;
  background:rgba(255,255,255,.06);
  border:1px solid rgba(255,255,255,.12);
  border-radius:14px;
  padding:16px 18px;
  color:#fff;
  transition:transform .2s ease, box-shadow .2s ease;
}
  /* Tipografías dentro de la tarjeta */
.service-card h3{ margin:0 0 6px; font-weight:700; }
.service-card p{ margin:6px 0; opacity:.95; line-height:1.45; }

/* Responsive: 1 columna en pantallas pequeñas */
@media (max-width: 900px){
  .services-grid{ grid-template-columns:1fr; }
}

.div2 {
  grid-area: 2 / 2 / 3 / 3;
  background-color: #00000; /* Azul claro */
}
.div2 .conten1{
  display:flex;
  flex-direction:column;
  align-items:flex-start;
  justify-content:flex-start;
  color:#fff;
  padding:24px 28px;
  text-align:left;
  gap:18px;
}
  .titulo-stack{
  font-size:clamp(22px,2.8vw,36px);
  font-weight:800;
  text-transform:uppercase;
  color:#fff;
  margin:0 0 6px 0;
  letter-spacing:.5px;
}

.stack-grid{
  display:grid;
  grid-template-columns:repeat(2, minmax(0,1fr));
  gap:16px 22px; /* filas/columnas */
  width:100%;
}

.stack-group{
  background:rgba(255,255,255,.05);
  border:1px solid rgba(255,255,255,.1);
  border-radius:12px;
  padding:14px 16px;
}

.group-title{
  margin:0 0 10px 0;
  font-weight:700;
  font-size:15px;
  letter-spacing:.3px;
  color:#fff;
}

.chips{
  display:flex;
  flex-wrap:wrap;
  gap:10px;
}

.chip{
  display:inline-block;
  font-size:13px;
  line-height:1;
  padding:8px 10px;
  border-radius:999px;
  background:rgba(255,255,255,.07);
  border:1px solid rgba(255,255,255,.12);
  color:#fff;
  white-space:nowrap;
  transition:transform .15s ease, box-shadow .15s ease, background .15s ease;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.04);
}

.chip:hover{
  transform:translateY(-2px);
  box-shadow:0 8px 18px rgba(0,0,0,.25);
  background:rgba(255,255,255,.12);
}

/* Responsive */
@media (max-width: 900px){
  .stack-grid{ grid-template-columns:1fr; }
}
.div3 {
  grid-area: 3 / 2 / 4 / 3;
  background-color: #00000; /* Verde claro */
}
.div3 .conten1{
  display:flex;
  flex-direction:column;
  align-items:flex-start;
  justify-content:flex-start;
  color:#fff;
  padding:24px 28px;
  text-align:left;
}

.titulo-exp{
  font-size:clamp(22px,2.8vw,36px);
  font-weight:800;
  text-transform:uppercase;
  color:#fff;
  margin:0 0 20px 0;
}

.timeline{
  display:flex;
  flex-direction:column;
  gap:20px;
  width:100%;
}

.job{
  background:rgba(255,255,255,.05);
  border:1px solid rgba(255,255,255,.1);
  border-radius:10px;
  padding:16px 20px;
  transition:transform .2s ease, box-shadow .2s ease;
}

.job:hover{
  transform:translateY(-2px);
  box-shadow:0 8px 20px rgba(0,0,0,.3);
}

.job h3{
  margin:0 0 4px 0;
  font-weight:700;
  color:#fff;
}

.periodo{
  font-size:14px;
  color:#40c9ff;
}

.job p{
  margin:6px 0 0 0;
  font-size:15px;
  opacity:.95;
  line-height:1.4;
}

.div4 {
  grid-area: 2 / 1 / 4 / 2;
  background-color: #00000; /* Naranja claro */
}
.div4 .conten1{
  display:flex;
  flex-direction:column;
  align-items:flex-start;
  justify-content:flex-start;
  color:#fff;
  padding:24px 28px;
  text-align:left;
}
.titulo-cert{
  font-size:clamp(22px,2.8vw,36px);
  font-weight:800;
  text-transform:uppercase;
  margin-bottom:18px;
  color:#ffffff;
  letter-spacing:0.5px;
}
  .cert-list{
  list-style:none;
  padding:0;
  margin:0;
  display:flex;
  flex-direction:column;
  gap:14px;
}
  .cert-list li{
  background:rgba(255,255,255,0.05);
  border:1px solid rgba(255,255,255,0.1);
  border-radius:10px;
  padding:12px 16px;
  line-height:1.4;
  font-size:15px;
  transition:transform .2s ease, box-shadow .2s ease;
}
.cert-list li:hover{
  transform:translateY(-3px);
  box-shadow:0 6px 16px rgba(0,0,0,0.3);
  background:rgba(255,255,255,0.08);
}

.cert-list strong{
  display:block;
  font-weight:700;
  margin-bottom:4px;
  color:#fff;
}
  .conten1 {
  background-color: #181818; /* Naranja claro */
  display: block;
   justify-content: center;
   align-items: center;
   width: 100%;
   height: 100%;
   overflow: visible;
   border-radius: .7rem;
}
    .div1:hover {
   box-shadow: none;
}
      .div2:hover {
   box-shadow: none;
}
      .div3:hover {
   box-shadow: none;
}
      .div4:hover {
   box-shadow: none;
}
`;
export default Acerca;