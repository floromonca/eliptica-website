"use client";

import { useState } from "react";
import Image from "next/image";

const services = [
  {
    number: "01",
    title: "Control de acceso",
    description: "Mantenimiento, diagnóstico e integración de sistemas de acceso para empresas, edificios e infraestructura crítica.",
  },
  {
    number: "02",
    title: "CCTV y seguridad electrónica",
    description: "Soporte para cámaras, grabadores, monitoreo local, cableado y componentes de seguridad electrónica.",
  },
  {
    number: "03",
    title: "Detección y extinción de incendios",
    description: "Mantenimiento de sistemas de detección, aviso, extinción, agente limpio, agua nebulizada y control de inundaciones.",
  },
  {
    number: "04",
    title: "Redes y telecomunicaciones",
    description: "Cableado estructurado, fibra óptica, racks, puntos de red, equipos de comunicación e infraestructura tecnológica.",
  },
  {
    number: "05",
    title: "Soporte TI empresarial",
    description: "Atención remota y en sitio para usuarios, equipos, conectividad, redes y sistemas de operación diaria.",
  },
  {
    number: "06",
    title: "Mantenimiento preventivo y correctivo",
    description: "Planes de mantenimiento, atención de fallas, asistencia técnica, reportes y recomendaciones de mejora.",
  },
];

const credibility = [
  "Infraestructura tecnológica",
  "Seguridad electrónica",
  "Telecomunicaciones",
  "Soporte empresarial",
];

const maintenanceItems = [
  "Visitas programadas de mantenimiento preventivo.",
  "Atención de fallas y soporte correctivo.",
  "Diagnóstico técnico y recomendaciones de mejora.",
  "Gestión de repuestos y materiales según diagnóstico técnico.",
  "Reportes con evidencia fotográfica antes y después.",
  "Historial técnico por cliente, sede o sistema.",
];

const reasons = [
  {
    title: "Experiencia técnica real",
    description: "Conocimiento en telecomunicaciones, redes, soporte técnico y mantenimiento de sistemas críticos.",
  },
  {
    title: "Operación flexible",
    description: "Atención preventiva, correctiva y soporte en sitio según la necesidad de cada cliente.",
  },
  {
    title: "Reportes claros",
    description: "Evidencia fotográfica, observaciones, recomendaciones y estado final del servicio.",
  },
];


function PreventiveIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3l7 3v5c0 4.5-2.9 7.7-7 9-4.1-1.3-7-4.5-7-9V6l7-3Z" />
      <path d="m9.5 12 1.8 1.8 3.7-4" />
    </svg>
  );
}

function CorrectiveIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8">
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.2 2.2-2.8-.6-.6-2.8 2.3-2.3Z" />
    </svg>
  );
}

function DiagnosticIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-3.5-3.5" />
      <path d="M8.5 11h5" />
      <path d="M11 8.5v5" />
    </svg>
  );
}

function ReportIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8">
      <path d="M8 3h8l4 4v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path d="M16 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </svg>
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#1E293B] scroll-smooth">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[84px] max-w-[1280px] items-center justify-between px-8 max-md:h-[72px] max-md:px-5">
          <a href="#" className="flex items-center" onClick={() => setMobileMenuOpen(false)}>
            <Image
              src="/logo-eliptica.png"
              alt="Elíptica Networks S.A.S."
              width={160}
              height={44}
              className="h-11 w-auto object-contain max-md:h-9"
              priority
            />
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-700 lg:flex">
            <a href="#servicios" className="transition hover:text-[#39A2BB]">Servicios</a>
            <a href="#mantenimiento" className="transition hover:text-[#39A2BB]">Mantenimiento</a>
            <a href="#experiencia" className="transition hover:text-[#39A2BB]">Experiencia</a>
            <a href="#reportes" className="transition hover:text-[#39A2BB]">Reportes</a>
            <a href="#contacto" className="transition hover:text-[#39A2BB]">Contacto</a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#contacto"
              className="hidden h-11 items-center rounded-full bg-[#26414C] px-5 text-sm font-bold text-white transition hover:bg-[#307787] lg:inline-flex"
            >
              Solicitar diagnóstico
            </a>

            <button
              type="button"
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-[#26414C] shadow-sm lg:hidden"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
            >
              <span className="text-2xl leading-none">
                {mobileMenuOpen ? "×" : "☰"}
              </span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="absolute left-0 right-0 top-full z-50 border-b border-slate-200 bg-white px-5 py-5 shadow-xl lg:hidden">
            <nav className="mx-auto flex max-w-[1280px] flex-col gap-3 text-base font-bold text-[#26414C]">
              <a href="#servicios" onClick={() => setMobileMenuOpen(false)} className="rounded-2xl bg-slate-50 px-4 py-3">
                Servicios
              </a>
              <a href="#mantenimiento" onClick={() => setMobileMenuOpen(false)} className="rounded-2xl bg-slate-50 px-4 py-3">
                Mantenimiento
              </a>
              <a href="#experiencia" onClick={() => setMobileMenuOpen(false)} className="rounded-2xl bg-slate-50 px-4 py-3">
                Experiencia
              </a>
              <a href="#reportes" onClick={() => setMobileMenuOpen(false)} className="rounded-2xl bg-slate-50 px-4 py-3">
                Reportes
              </a>
              <a href="#contacto" onClick={() => setMobileMenuOpen(false)} className="rounded-2xl bg-[#39A2BB] px-4 py-3 text-white">
                Contacto
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-white border-b border-slate-100">
        {/* Capa de fondo dividido exacta alineada al Grid */}
        <div className="absolute inset-0 -z-10 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] pointer-events-none">
          <div className="bg-white" />
          <div className="relative hidden bg-[#26414C] lg:block">
            {/* Gradientes e iluminación dentro de su contenedor real */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(57,162,187,0.35),transparent_32%),radial-gradient(circle_at_35%_80%,rgba(231,186,73,0.18),transparent_28%)]" />
          </div>
        </div>

        {/* Contenedor de contenido */}
        <div className="relative mx-auto grid min-h-[600px] max-w-[1280px] items-center gap-12 px-8 py-10 lg:grid-cols-[1.1fr_0.9fr] max-md:px-5 max-md:py-16">

          {/* Lado Izquierdo: Textos y Acciones */}
          <div className="flex flex-col justify-center">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-[#39A2BB]/30 bg-[#39A2BB]/8 px-4 py-2 text-xs font-bold tracking-wide text-[#307787]">
                Disponibilidad, Trazabilidad y Continuidad
              </p>
            </div>

            <h1 className="max-w-[640px] text-[46px] font-black leading-[1.08] tracking-[-0.04em] text-[#26414C] max-lg:text-5xl max-md:text-4xl">
              Mantenimiento e integración de sistemas tecnológicos para empresas en Colombia.
            </h1>

            <p className="mt-5 max-w-[560px] text-lg leading-[1.75] text-slate-600 max-md:text-base">
              Ayudamos a empresas, edificios e infraestructura crítica a mantener
              operativos sus sistemas de control de acceso, CCTV, redes, soporte TI y
              detección de incendios, con atención preventiva, correctiva y reportes
              técnicos claros.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contacto"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#39A2BB] px-7 text-sm font-bold text-white shadow-sm transition hover:bg-[#307787]"
              >
                Solicitar diagnóstico
              </a>
              <a
                href="#servicios"
                className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-7 text-sm font-bold text-slate-700 shadow-sm transition hover:border-[#39A2BB] hover:text-[#39A2BB]"
              >
                Ver servicios
              </a>
            </div>
          </div>

          {/* Lado Derecho: Visual técnico corporativo */}
          <div className="relative flex items-center justify-center lg:justify-end lg:py-6">
            <div className="relative w-full max-w-[380px] rounded-[28px] bg-[#315564] p-3 shadow-2xl">
              {/* Detalles decorativos sutiles */}
              <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[#39A2BB]/25 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-[#E7BA49]/15 blur-3xl" />

              <div className="relative rounded-[22px] bg-white p-5 max-md:p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#D74C4F]">
                      Operación técnica
                    </p>

                    <h2 className="mt-3 text-[21px] font-black leading-[1.16] tracking-[-0.03em] text-[#26414C] max-md:text-2xl">
                      Visibilidad sobre mantenimiento, soporte y continuidad.
                    </h2>

                    <p className="mt-3 text-sm leading-[1.6] text-slate-600">
                      Seguimiento de actividades, evidencias y estado de los sistemas atendidos.
                    </p>
                  </div>
                </div>

                {/* Métricas visuales */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    ["Preventivo", "Programado"],
                    ["Correctivo", "En atención"],
                    ["Reportes", "Documentados"],
                  ].map(([title, value]) => (
                    <div
                      key={title}
                      className="rounded-xl border border-slate-100 bg-[#F8FAFC] px-2 py-2.5 text-center"
                    >
                      <p className="text-[10px] font-black uppercase tracking-wide text-slate-400">
                        {title}
                      </p>
                      <p className="mt-2 text-xs font-black text-[#26414C]">{value}</p>
                    </div>
                  ))}
                </div>

                {/* Estado operativo */}
                <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                    <p className="text-sm font-black text-[#26414C]">Estado operativo</p>
                    <span className="rounded-full bg-[#39A2BB]/10 px-3 py-1 text-[11px] font-bold text-[#307787]">
                      Seguimiento
                    </span>
                  </div>

                  <div className="space-y-2 px-3 py-3">
                    {[
                      ["Control de acceso", "Operativo", "bg-emerald-50 text-emerald-700"],
                      ["CCTV", "Programado", "bg-[#E7BA49]/15 text-[#8A6A16]"],
                      ["Redes y conectividad", "Diagnóstico", "bg-[#39A2BB]/10 text-[#307787]"],
                      ["Sistema contra incendio", "Seguimiento", "bg-slate-100 text-slate-600"],
                    ].map(([system, status, badgeClass]) => (
                      <div
                        key={system}
                        className="flex items-center justify-between gap-4 rounded-xl bg-[#F8FAFC] px-3 py-2.5"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="h-2.5 w-2.5 flex-none rounded-full bg-[#39A2BB]" />
                          <p className="truncate text-sm font-semibold text-[#26414C]">
                            {system}
                          </p>
                        </div>

                        <span className={`flex-none rounded-full px-3 py-1 text-[11px] font-bold ${badgeClass}`}>
                          {status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>
      {/* Grid Credibilidad */}
      <section className="relative z-20 -mt-px border-y border-slate-200 bg-white px-8 py-10 max-md:px-5">
        <div className="mx-auto grid max-w-[1280px] gap-4 sm:grid-cols-2 md:grid-cols-4">
          {[
            "Infraestructura tecnológica",
            "Seguridad electrónica",
            "Telecomunicaciones",
            "Soporte empresarial"
          ].map((item) => (
            <div
              key={item}
              className="flex h-14 items-center justify-center rounded-2xl bg-[#F8FAFC] px-5 text-center border border-slate-100"
            >
              <p className="text-[14px] font-bold text-[#26414C]">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sección de Servicios */}
      <section id="servicios" className="relative z-10 scroll-mt-28 lg:scroll-mt-36 bg-slate-100 px-8 py-24 max-md:px-5 max-md:py-16">
        <div className="mx-auto max-w-[1280px]">

          {/* Cabecera de la Sección */}
          <div className="max-w-[760px]">
            <p className="text-[12px] font-black uppercase tracking-[0.24em] text-[#39A2BB]">
              Qué hacemos
            </p>
            <h2 className="mt-4 text-[40px] font-black leading-[1.15] tracking-[-0.03em] text-[#26414C] max-md:text-3xl">
              Servicios técnicos para mantener operativa tu infraestructura.
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-slate-600">
              Elíptica se enfoca en servicios técnicos que requieren continuidad,
              documentación y respuesta oportuna.
            </p>
          </div>

          {/* Cuadrícula de Tarjetas Blancas */}
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                number: "01",
                title: "Control de acceso",
                description: "Mantenimiento, diagnóstico e integración de sistemas de acceso para empresas, edificios e infraestructura crítica."
              },
              {
                number: "02",
                title: "CCTV y seguridad electrónica",
                description: "Soporte para cámaras, grabadores, monitoreo local, cableado y componentes de seguridad electrónica."
              },
              {
                number: "03",
                title: "Detección y extinción de incendios",
                description: "Mantenimiento de sistemas de detección, aviso, extinción, agente limpio, agua nebulizada y control de inundaciones."
              },
              {
                number: "04",
                title: "Redes y telecomunicaciones",
                description: "Cableado estructurado, fibra óptica, racks, puntos de red, equipos de comunicación e infraestructura tecnológica."
              },
              {
                number: "05",
                title: "Soporte TI empresarial",
                description: "Atención remota y en sitio para usuarios, equipos, conectividad, redes y sistemas de operación diaria."
              },
              {
                number: "06",
                title: "Mantenimiento preventivo y correctivo",
                description: "Planes de mantenimiento, atención de fallas, asistencia técnica, reportes y recomendaciones de mejora."
              }
            ].map((service) => (
              <article
                key={service.number}
                className="flex flex-col min-h-[240px] rounded-[24px] border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#39A2BB]/40 hover:shadow-md max-md:min-h-0 max-md:p-6"
              >
                {/* Número indicador */}
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#39A2BB]/10 text-xs font-black text-[#39A2BB]">
                  {service.number}
                </div>

                {/* Título del Servicio */}
                <h3 className="mt-6 text-xl font-black leading-[1.3] text-[#26414C]">
                  {service.title}
                </h3>

                {/* Descripción */}
                <p className="mt-3 text-sm leading-[1.6] text-slate-600">
                  {service.description}
                </p>
              </article>
            ))}
          </div>

          {/* Servicio destacado con imagen */}
          <div className="mt-10 overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm">
            <div className="grid items-stretch lg:grid-cols-[0.95fr_1.05fr]">
              <div className="relative min-h-[320px] overflow-hidden bg-slate-900 max-md:min-h-[240px]">
                <img
                  src="/tecnico-contra-incendios-eliptica.png"
                  alt="Técnico de Elíptica inspeccionando un sistema contra incendios"
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#26414C]/45 via-transparent to-transparent" />
              </div>

              <div className="flex flex-col justify-center p-8 lg:p-10">
                <p className="text-[12px] font-black uppercase tracking-[0.24em] text-[#39A2BB]">
                  Servicio destacado
                </p>
                <h3 className="mt-3 max-w-[560px] text-3xl font-black leading-tight tracking-[-0.03em] text-[#26414C] max-md:text-2xl">
                  Inspección y mantenimiento de sistemas contra incendios.
                </h3>
                <p className="mt-4 max-w-[560px] text-base leading-[1.7] text-slate-600">
                  Revisión técnica de paneles, válvulas, señales, componentes de detección y sistemas de protección para mantener continuidad, seguridad y trazabilidad del servicio.
                </p>

                <div className="mt-6 grid gap-3 text-sm font-bold text-[#26414C] sm:grid-cols-2">
                  {["Detección", "Extinción", "Pruebas técnicas", "Reporte documentado"].map((item) => (
                    <div key={item} className="rounded-xl border border-slate-100 bg-[#F8FAFC] px-4 py-3">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
      {/* Mantenimiento */}
      <section id="mantenimiento" className="relative z-10 scroll-mt-28 lg:scroll-mt-36 overflow-hidden bg-[#26414C] px-8 py-32 text-white max-md:px-5 max-md:py-20">
        <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-[#39A2BB]/15 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-[#E7BA49]/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-[1280px] items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">

          {/* Columna Izquierda: Mensajes */}
          <div className="lg:sticky lg:top-28">
            <p className="text-[13px] font-black uppercase tracking-[0.28em] text-[#39A2BB]">
              Mantenimiento para empresas
            </p>

            <h2 className="mt-4 max-w-[620px] text-[40px] font-black leading-[1.12] tracking-[-0.03em] text-white max-md:text-3xl">
              Mantenimiento técnico para reducir fallas y proteger la continuidad operativa.
            </h2>

            <p className="mt-6 max-w-[540px] text-lg leading-[1.7] text-slate-300">
              Para empresas que necesitan continuidad, control técnico y respuesta documentada.
            </p>

            <div className="mt-8 max-w-[500px] rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs font-black uppercase tracking-[0.24em] text-[#39A2BB]">
                Objetivo
              </p>
              <p className="mt-3 text-base font-semibold leading-7 text-white">
                Reducir fallas recurrentes, mejorar el seguimiento y documentar cada intervención técnica.
              </p>
            </div>
          </div>

          {/* Columna Derecha: Tarjeta de Módulos */}
          <div className="w-full rounded-[32px] bg-[#315564] p-4 shadow-2xl">
            <div className="rounded-[24px] bg-white p-6 text-[#26414C] max-md:p-5">

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: <PreventiveIcon />, title: "Preventivo", detail: "Revisiones programadas para anticipar fallas y mantener los sistemas operativos." },
                  { icon: <CorrectiveIcon />, title: "Correctivo", detail: "Atención de fallas, diagnóstico en sitio y recuperación del servicio." },
                  { icon: <DiagnosticIcon />, title: "Diagnóstico", detail: "Evaluación técnica para identificar causa, riesgo y acciones recomendadas." },
                  { icon: <ReportIcon />, title: "Reporte", detail: "Evidencia, observaciones y cierre técnico documentado para el cliente." },
                ].map(({ icon, title, detail }) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4 flex flex-col justify-between"
                  >
                    <div>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#39A2BB]/10 text-[#39A2BB]">
                        {icon}
                      </span>
                      <h3 className="mt-4 text-lg font-black text-[#26414C] leading-none">
                        {title}
                      </h3>
                      <p className="mt-2 text-xs font-semibold leading-relaxed text-slate-500">
                        {detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-[#39A2BB]/20 bg-[#39A2BB]/5 p-4">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-[#307787]">
                  Flujo de atención
                </p>

                <div className="mt-3 grid gap-2 text-center text-xs font-black text-[#26414C] grid-cols-2 sm:grid-cols-4">
                  {["Detectar", "Atender", "Documentar", "Recomendar"].map((step) => (
                    <div key={step} className="rounded-xl bg-white px-1 py-2.5 shadow-sm border border-slate-100/60">
                      {step}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Experiencia */}
      <section id="experiencia" className="relative z-10 scroll-mt-28 lg:scroll-mt-36 bg-white px-8 py-24 max-md:px-5 max-md:py-16">
        <div className="mx-auto grid max-w-[1280px] items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">

          {/* Columna Izquierda: Mensaje Principal */}
          <div>
            <p className="text-[13px] font-black uppercase tracking-[0.28em] text-[#39A2BB]">
              Por qué Elíptica
            </p>

            <h2 className="mt-4 max-w-[560px] text-[40px] font-black leading-[1.15] tracking-[-0.03em] text-[#26414C] max-md:text-3xl">
              Experiencia técnica aplicada a operación real.
            </h2>

            <p className="mt-5 max-w-[520px] text-base leading-[1.75] text-slate-600">
              Conocimiento práctico en infraestructura tecnológica, soporte técnico y mantenimiento de sistemas que necesitan continuidad.
            </p>
          </div>

          {/* Columna Derecha: Tarjetas de Beneficios */}
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-3 lg:grid-cols-1">
            {[
              {
                icon: <DiagnosticIcon />,
                title: "Infraestructura crítica",
                description: "Redes, telecomunicaciones, sistemas técnicos y operación empresarial.",
              },
              {
                icon: <CorrectiveIcon />,
                title: "Atención en campo",
                description: "Soporte preventivo, correctivo y diagnóstico según la necesidad del cliente.",
              },
              {
                icon: <ReportIcon />,
                title: "Trabajo documentado",
                description: "Evidencia, observaciones, recomendaciones y cierre técnico claro.",
              },
            ].map(({ icon, title, description }) => (
              <article
                key={title}
                className="group flex flex-col sm:flex-row lg:flex-row items-start gap-5 rounded-[24px] border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#39A2BB]/30 hover:shadow-md"
              >
                {/* Contenedor del Icono */}
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-[#39A2BB]/10 text-[#39A2BB] transition-colors duration-300 group-hover:bg-[#39A2BB] group-hover:text-white">
                  {icon}
                </span>

                {/* Textos */}
                <div className="flex-1">
                  <h3 className="text-lg font-black leading-snug text-[#26414C]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Reportes y Trazabilidad */}
      <section id="reportes" className="relative z-10 scroll-mt-28 lg:scroll-mt-36 overflow-hidden border-y border-slate-100 bg-[#F8FAFC] px-8 py-24 max-md:px-5 max-md:py-16">

        {/* Luces ambientales sutiles en el fondo general */}
        <div className="pointer-events-none absolute left-0 top-1/4 h-[500px] w-[500px] rounded-full bg-[#39A2BB]/5 blur-[140px]" />

        <div className="mx-auto grid max-w-[1280px] items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">

          {/* Columna Izquierda: Mockup Visual de la App */}
          <div className="relative order-2 rounded-[32px] bg-[#26414C] p-3 shadow-2xl transition-all duration-500 hover:scale-[1.01] lg:order-1">
            {/* Destellos internos del marco oscuro */}
            <div className="pointer-events-none absolute -left-4 -top-4 h-40 w-40 rounded-full bg-[#39A2BB]/20 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-4 -right-4 h-40 w-40 rounded-full bg-[#E7BA49]/15 blur-2xl" />

            <div className="relative overflow-hidden rounded-[24px] bg-white text-[#26414C]">

              {/* Barra de Ventana estilo Sistema Operativo / SaaS */}
              <div className="flex items-center justify-between border-b border-slate-100 bg-[#F8FAFC] px-6 py-4">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-slate-200" />
                  <span className="h-3 w-3 rounded-full bg-slate-200" />
                  <span className="h-3 w-3 rounded-full bg-slate-200" />
                </div>
                <span className="rounded-full bg-emerald-50 border border-emerald-200/60 px-3 py-1 text-xs font-black tracking-wide text-emerald-700 shadow-sm flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Reporte Cerrado
                </span>
              </div>

              {/* Contenido del Reporte */}
              <div className="p-6 max-md:p-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.24em] text-[#39A2BB]">
                    Servicio documentado
                  </p>
                  <h3 className="mt-1 text-2xl font-black tracking-[-0.02em] text-[#26414C]">
                    Evidencia Técnica de Servicio
                  </h3>
                </div>

                {/* Bloques de fotos (Antes / Durante / Después) */}
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      label: "Antes",
                      detail: "Condición inicial",
                      image: "/evidencia-antes.png",
                      alt: "Evidencia técnica antes del servicio",
                    },
                    {
                      label: "Durante",
                      detail: "Intervención",
                      image: "/evidencia-durante.png",
                      alt: "Evidencia técnica durante la intervención",
                    },
                    {
                      label: "Después",
                      detail: "Validación final",
                      image: "/evidencia-despues.png",
                      alt: "Evidencia técnica después del servicio",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm transition hover:border-[#39A2BB]/30"
                    >
                      <div className="relative h-24 overflow-hidden rounded-lg bg-slate-900">
                        <img
                          src={item.image}
                          alt={item.alt}
                          className="h-full w-full object-cover transition duration-300 hover:scale-105"
                        />
                        <span className="absolute bottom-1.5 right-1.5 rounded bg-black/50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white/90">
                          foto
                        </span>
                      </div>
                      <p className="mt-3 text-sm font-black text-[#26414C]">{item.label}</p>
                      <p className="text-[11px] font-semibold text-slate-400">{item.detail}</p>
                    </div>
                  ))}
                </div>

                {/* Fila de Estado y Recomendaciones */}
                <div className="mt-5 grid gap-4 sm:grid-cols-[0.8fr_1.2fr]">
                  <div className="rounded-xl bg-[#39A2BB]/8 p-4 border border-[#39A2BB]/10">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#307787]">
                      Estado Final
                    </p>
                    <p className="mt-2 text-xl font-black text-[#26414C]">
                      Operativo
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                      Sistema validado para continuidad.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#307787]">
                      Recomendación
                    </p>
                    <p className="mt-2 text-xs font-semibold leading-relaxed text-slate-600">
                      Mantener revisión periódica, conservar histórico de eventos y programar seguimiento preventivo.
                    </p>
                  </div>
                </div>

                {/* Badges de Proceso */}
                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                  {["Paso 1: Registrado", "Paso 2: Validado", "Paso 3: Entregado"].map((item, idx) => (
                    <span
                      key={item}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold ${idx === 2
                        ? "bg-[#39A2BB] text-white"
                        : "bg-slate-100 text-slate-600"
                        }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          </div>

          {/* Columna Derecha: Mensaje y Lista de Beneficios */}
          <div className="order-1 lg:order-2">
            <p className="text-[13px] font-black uppercase tracking-[0.28em] text-[#39A2BB]">
              Reportes y trazabilidad
            </p>

            <h2 className="mt-4 max-w-[560px] text-[40px] font-black leading-[1.15] tracking-[-0.03em] text-[#26414C] max-md:text-3xl">
              Que cada servicio deje evidencia, historial y cierre técnico.
            </h2>

            <p className="mt-5 max-w-[540px] text-base leading-[1.7] text-slate-600">
              El valor no está solo en atender una falla o solicitud. Está en documentar con precisión qué se encontró, qué solución se aplicó y qué acciones preventivas deben tomarse a futuro.
            </p>

            {/* Lista Optimizada (Reemplaza las tarjetas repetitivas) */}
            <div className="mt-8 space-y-4 max-w-[520px]">
              {[
                ["Evidencia visual inmediata", "Fotografías claras del estado antes, durante y después del servicio."],
                ["Cierre técnico estructurado", "Reporte formal del estado final del sistema y observaciones clave."],
                ["Historial de mantenimiento", "Trazabilidad completa acumulada útil para auditorías e inspecciones."],
                ["Recomendaciones de mejora", "Sugerencias proactivas para prevenir fallas y presupuestar repuestos."],
              ].map(([title, detail]) => (
                <div key={title} className="flex gap-4 items-start p-2 rounded-xl transition hover:bg-white/60">
                  <span className="flex h-6 w-6 mt-0.5 items-center justify-center rounded-full bg-[#39A2BB]/10 text-[#39A2BB] flex-none">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <div>
                    <h4 className="text-base font-black text-[#26414C]">{title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="relative z-10 scroll-mt-24 bg-slate-100 px-8 pb-28 pt-12 max-md:px-5 max-md:pb-20 max-md:pt-6">
        <div className="mx-auto max-w-[1180px] overflow-hidden rounded-[36px] bg-white shadow-xl ring-1 ring-slate-200">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">

            {/* Mensaje principal */}
            <div className="relative overflow-hidden bg-[#39A2BB] px-10 py-10 text-white md:px-12 md:py-12 max-md:p-8">
              <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/15 blur-3xl" />
              <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#26414C]/20 blur-3xl" />

              <div className="relative z-10 max-w-[560px]">
                <p className="text-[12px] font-black uppercase tracking-[0.24em] text-white/80">
                  Contacto técnico
                </p>

                <h2 className="mt-4 text-[44px] font-black leading-[1.08] tracking-[-0.03em] max-md:text-3xl">
                  Hablemos de tus sistemas tecnológicos.
                </h2>

                <p className="mt-5 max-w-[520px] text-lg leading-[1.75] text-white/90">
                  Cuéntanos qué necesitas mantener, revisar o mejorar. Te ayudamos a definir un plan técnico claro, documentado y sostenible.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="https://wa.me/15198573480"
                    className="inline-flex h-[54px] items-center justify-center rounded-full bg-[#26414C] px-8 text-[15px] font-bold text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:bg-[#1E3540]"
                  >
                    Hablar por WhatsApp
                  </a>
                  <a
                    href="mailto:info@eliptica.co"
                    className="inline-flex h-[54px] items-center justify-center rounded-full border-2 border-white px-8 text-[15px] font-bold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-white hover:text-[#26414C]"
                  >
                    Enviar correo
                  </a>
                </div>

                <div className="mt-10 rounded-2xl border border-white/20 bg-white/10 px-5 py-4">
                  <p className="text-sm font-semibold leading-relaxed text-white/85">
                    Diagnóstico claro · Mantenimiento preventivo · Soporte documentado
                  </p>
                </div>
              </div>
            </div>

            {/* Datos de contacto */}
            <div className="bg-white p-10 max-md:p-8">
              <p className="text-[12px] font-black uppercase tracking-[0.24em] text-[#39A2BB]">
                Información de contacto
              </p>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "WhatsApp",
                    detail: "Respuesta para diagnóstico, mantenimiento y soporte técnico.",
                    value: "Solicitar diagnóstico técnico",
                  },
                  {
                    title: "Correo",
                    detail: "Escríbenos para solicitudes, cotizaciones o seguimiento técnico.",
                    value: "info@eliptica.co",
                  },
                  {
                    title: "Dirección",
                    detail: "Carrera 82 No. 77-32 Piso 1",
                    value: "Bogotá, Colombia",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-5"
                  >
                    <p className="text-sm font-black text-[#26414C]">{item.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.detail}</p>
                    <p className="mt-3 text-sm font-black text-[#39A2BB]">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#39A2BB]/20 bg-[#39A2BB]/5 p-5">
                <p className="text-sm font-black text-[#26414C]">
                  Atención enfocada en continuidad operativa
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Revisamos la necesidad, identificamos el sistema crítico y proponemos una ruta de atención clara.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#26414C] px-8 py-10 text-white max-md:px-5">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {/* Logo integrado al fondo oscuro */}
          <div className="flex items-center">
            <Image
              src="/logo-eliptica.png"
              alt="Elíptica Networks S.A.S."
              width={150}
              height={38}
              className="h-9 w-auto object-contain brightness-0 invert"
            />
          </div>

          <p className="max-w-xl text-sm leading-6 text-slate-300 md:text-right">
            © 2026 Elíptica Networks S.A.S. Servicios técnicos para empresas en Colombia.
          </p>
        </div>
      </footer>
    </main>
  );
}