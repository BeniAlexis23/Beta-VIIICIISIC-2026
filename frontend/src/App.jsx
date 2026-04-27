import React, { useState } from "react";
import { CalendarDays, CheckCircle2, MapPin, Send, UsersRound } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const themes = [
  ["01", "Inteligencia artificial aplicada", "Automatizacion, modelos generativos, analitica y soluciones responsables."],
  ["02", "Ciberseguridad y datos", "Proteccion de informacion, auditoria, privacidad y gestion del riesgo."],
  ["03", "Investigacion formativa", "Metodologias, publicaciones, prototipos y transferencia tecnologica."],
  ["04", "Transformacion digital", "Arquitecturas, servicios cloud, UX, gestion de procesos e innovacion."]
];

const schedule = [
  ["Dia 1", "Inauguracion y ponencias magistrales", "Apertura institucional, conferencias internacionales y networking academico."],
  ["Dia 2", "Talleres de especializacion", "Laboratorios practicos sobre IA, seguridad, investigacion y desarrollo web."],
  ["Dia 3", "Conversatorio de investigacion", "Presentacion de proyectos, posters y experiencias de semilleros."],
  ["Dia 4", "Hackathon y concursos", "Programacion, e-sports, retos de innovacion y actividades de integracion."],
  ["Dia 5", "Clausura y certificacion", "Reconocimientos, conclusiones del congreso y cierre cultural."]
];

const speakers = [
  ["https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80", "Especialista internacional", "Inteligencia artificial y educacion superior"],
  ["https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80", "Investigadora invitada", "Investigacion cientifica aplicada"],
  ["https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80", "Consultor senior", "Ciberseguridad y gobierno de datos"],
  ["https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=500&q=80", "Lider de innovacion", "Transformacion digital y cloud"]
];

const activities = [
  "Concurso de programacion",
  "Hackathon",
  "Torneo e-sports",
  "Conversatorio de investigacion",
  "Pasacalle sistemico",
  "Reencuentro de egresados"
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b border-white/15 bg-slate-950/75 px-4 py-3 text-white backdrop-blur-xl md:px-14">
      <a className="inline-flex min-w-0 items-center gap-3" href="#inicio" aria-label="VIII CIISIC inicio">
        <span className="grid h-12 w-12 place-items-center border border-white/55 bg-ciisic-red font-black">VIII</span>
        <span>
          <strong className="block">CIISIC 2026</strong>
          <small className="hidden text-xs text-white/70 sm:block">Facultad de Ingenieria UNDC</small>
        </span>
      </a>
      <nav className="hidden justify-self-center gap-6 text-sm text-white/80 lg:flex" aria-label="Navegacion principal">
        <a className="hover:text-white" href="#acerca">Acerca</a>
        <a className="hover:text-white" href="#programa">Programa</a>
        <a className="hover:text-white" href="#call">Call for papers</a>
        <a className="hover:text-white" href="#ponentes">Ponentes</a>
        <a className="hover:text-white" href="#sede">Sede</a>
      </nav>
      <a className="button button-primary hidden sm:inline-flex" href="#registro">Registro</a>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative grid min-h-screen items-end overflow-hidden text-white">
      <div
        className="absolute inset-0 scale-[1.03] bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2200&q=85')" }}
        role="img"
        aria-label="Auditorio academico durante un congreso de tecnologia"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,20,32,.92),rgba(8,20,32,.72)_48%,rgba(8,20,32,.2)),linear-gradient(0deg,rgba(8,20,32,.8),transparent_42%)]" />
      <div className="relative mx-auto w-[min(1120px,calc(100%-36px))] pb-8 pt-36">
        <p className="eyebrow !text-cyan-200">Universidad Nacional de Canete</p>
        <h1 className="max-w-5xl text-5xl font-black leading-none tracking-normal md:text-7xl lg:text-[86px]">VIII Congreso Internacional de Ingenieria de Sistemas e Investigacion Cientifica</h1>
        <p className="mt-5 max-w-3xl text-lg text-white/85 md:text-xl">Cinco dias para conectar investigacion, inteligencia artificial, ciberseguridad, transformacion digital y talento sistemico desde la Facultad de Ingenieria de la UNDC.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="button button-primary" href="#registro">Inscribirme</a>
          <a className="button button-secondary" href="#programa">Ver programa</a>
        </div>
        <div className="mt-10 grid bg-white/95 text-ciisic-ink shadow-soft md:grid-cols-4">
          {[
            ["Fecha", "Octubre 2026", CalendarDays],
            ["Modalidad", "Presencial y virtual", UsersRound],
            ["Certificacion", "100 horas academicas", CheckCircle2],
            ["Sede", "Casa de la Cultura", MapPin]
          ].map(([label, value, Icon]) => (
            <div className="border-b border-slate-200 p-5 md:border-b-0 md:border-r md:last:border-r-0" key={label}>
              <Icon className="mb-3 h-5 w-5 text-ciisic-blue" />
              <p className="mb-1 text-xs font-black uppercase text-ciisic-muted">{label}</p>
              <p className="font-black">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, compact = false }) {
  return (
    <div className={compact ? "mb-8 max-w-3xl" : "mb-8 grid items-end gap-8 md:grid-cols-[.8fr_1.2fr]"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="text-3xl font-black leading-tight tracking-normal md:text-5xl">{title}</h2>
    </div>
  );
}

function RegistrationForm() {
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "Enviando registro..." });

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    payload.acceptTerms = data.get("acceptTerms") === "on";

    try {
      const response = await fetch(`${API_URL}/registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();

      if (!response.ok) {
        const firstError = result.errors ? Object.values(result.errors)[0] : result.message;
        throw new Error(firstError || "No se pudo completar el registro.");
      }

      form.reset();
      setStatus({ type: "success", message: "Registro enviado correctamente. Te contactaremos con los siguientes pasos." });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setLoading(false);
    }
  }

  const statusColor = status.type === "success" ? "text-ciisic-green" : status.type === "error" ? "text-ciisic-red" : "text-ciisic-muted";

  return (
    <form className="grid gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-soft" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="field">Nombres<input className="input" name="names" autoComplete="given-name" required /></label>
        <label className="field">Apellidos<input className="input" name="lastNames" autoComplete="family-name" required /></label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="field">DNI o documento<input className="input" name="documentId" required /></label>
        <label className="field">Telefono<input className="input" name="phone" autoComplete="tel" required /></label>
      </div>
      <label className="field">Correo electronico<input className="input" name="email" type="email" autoComplete="email" required /></label>
      <label className="field">Institucion<input className="input" name="institution" required placeholder="UNDC, empresa u otra institucion" /></label>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="field">Perfil<select className="input" name="role" required><option value="">Seleccionar</option><option>Estudiante</option><option>Docente</option><option>Profesional</option><option>Investigador</option><option>Egresado</option></select></label>
        <label className="field">Modalidad<select className="input" name="attendance" required><option value="">Seleccionar</option><option>Presencial</option><option>Virtual</option></select></label>
      </div>
      <label className="field">Eje de interes<select className="input" name="interest" required><option value="">Seleccionar</option><option>Inteligencia artificial aplicada</option><option>Ciberseguridad y datos</option><option>Investigacion formativa</option><option>Transformacion digital</option><option>Hackathon y concursos</option></select></label>
      <label className="grid grid-cols-[18px_1fr] items-start gap-2 text-sm font-bold text-ciisic-muted"><input className="mt-1" name="acceptTerms" type="checkbox" required /> Acepto el tratamiento de mis datos para fines de registro y comunicacion del congreso.</label>
      <button className="button button-primary w-full gap-2 disabled:cursor-not-allowed disabled:opacity-70" type="submit" disabled={loading}>
        <Send className="h-4 w-4" /> {loading ? "Enviando..." : "Enviar registro"}
      </button>
      <p className={`min-h-6 text-sm font-black ${statusColor}`} role="status" aria-live="polite">{status.message}</p>
    </form>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section className="section-shell" id="acerca">
          <SectionTitle eyebrow="Acerca del evento" title="Un encuentro para convertir conocimiento en impacto regional." />
          <div className="grid items-center gap-10 md:grid-cols-[.9fr_1.1fr]">
            <p className="text-lg text-ciisic-muted">El VIII CIISIC reune a estudiantes, docentes, egresados, investigadores y profesionales para compartir avances, experiencias y proyectos en ingenieria de sistemas e investigacion cientifica.</p>
            <div className="grid gap-4 sm:grid-cols-3">
              {[["5", "dias academicos y culturales"], ["12+", "ponentes nacionales e internacionales"], ["8", "actividades formativas y concursos"]].map(([number, label]) => (
                <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm" key={label}>
                  <strong className="block text-5xl font-black text-ciisic-blue">{number}</strong>
                  <span className="font-bold text-ciisic-muted">{label}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="section-shell">
            <SectionTitle eyebrow="Ejes tematicos" title="Temas para investigar, debatir y construir." compact />
            <div className="grid gap-4 md:grid-cols-4">
              {themes.map(([number, title, text]) => (
                <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm" key={title}>
                  <span className="font-black text-ciisic-gold">{number}</span>
                  <h3 className="mt-3 text-xl font-black">{title}</h3>
                  <p className="mt-2 text-ciisic-muted">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell" id="programa">
          <SectionTitle eyebrow="Cronograma" title="Semana CIISIC" />
          <div className="grid gap-4">
            {schedule.map(([day, title, text]) => (
              <article className="grid gap-3 rounded-lg border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-[120px_1fr]" key={day}>
                <time className="font-black uppercase text-ciisic-red">{day}</time>
                <div><h3 className="text-xl font-black">{title}</h3><p className="mt-2 text-ciisic-muted">{text}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-ciisic-ink text-white" id="call">
          <div className="section-shell grid gap-10 md:grid-cols-[.9fr_1.1fr]">
            <div>
              <p className="eyebrow !text-cyan-200">Call for papers</p>
              <h2 className="text-3xl font-black leading-tight md:text-5xl">Presenta tu investigacion en el VIII CIISIC.</h2>
              <p className="mt-5 text-lg text-white/75">Se invita a la comunidad academica a enviar articulos, posters y prototipos vinculados a ingenieria de sistemas, tecnologias emergentes e investigacion aplicada.</p>
            </div>
            <ul className="grid gap-3">
              {["Recepcion de resumenes y trabajos completos", "Evaluacion por comite cientifico", "Exposicion oral o poster academico", "Constancia de participacion y reconocimiento"].map((item) => (
                <li className="border-l-4 border-ciisic-gold bg-white/10 p-4 font-bold" key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-shell" id="ponentes">
          <SectionTitle eyebrow="Ponentes invitados" title="Voces para mirar la tecnologia con rigor y futuro." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {speakers.map(([image, name, topic]) => (
              <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm" key={name}>
                <img className="aspect-square w-full object-cover" src={image} alt={name} />
                <div className="p-5"><h3 className="text-xl font-black">{name}</h3><p className="mt-2 text-ciisic-muted">{topic}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell">
          <SectionTitle eyebrow="Eventos y concursos" title="Una semana academica con vida universitaria." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((activity, index) => (
              <article className={`grid min-h-28 items-end rounded-lg p-5 text-xl font-black text-white ${index % 3 === 0 ? "bg-gradient-to-br from-ciisic-blue to-ciisic-teal" : index % 3 === 1 ? "bg-gradient-to-br from-ciisic-red to-ciisic-gold" : "bg-gradient-to-br from-ciisic-green to-ciisic-blue"}`} key={activity}>{activity}</article>
            ))}
          </div>
        </section>

        <section className="section-shell grid items-center gap-10 md:grid-cols-2" id="sede">
          <div className="min-h-[420px] rounded-lg bg-cover bg-center shadow-soft" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1300&q=82')" }} role="img" aria-label="Estudiantes caminando en una sede universitaria" />
          <div>
            <p className="eyebrow">Sede</p>
            <h2 className="text-3xl font-black leading-tight md:text-5xl">Auditorio Casa de la Cultura</h2>
            <p className="mt-5 text-lg text-ciisic-muted">Av. Mariscal Benavides, San Vicente de Canete. Un punto de encuentro para la comunidad de Ingenieria de Sistemas, investigadores y aliados tecnologicos.</p>
            <a className="button button-dark mt-7" href="#registro">Reservar participacion</a>
          </div>
        </section>

        <section className="section-shell grid items-start gap-10 md:grid-cols-[.85fr_1.15fr]" id="registro">
          <div>
            <p className="eyebrow">Inscripciones</p>
            <h2 className="text-3xl font-black leading-tight md:text-5xl">Registra tu participacion</h2>
            <p className="mt-5 text-lg text-ciisic-muted">Completa tus datos para separar tu cupo. El equipo organizador podra validar tu informacion y contactarte con los siguientes pasos.</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["Acceso a ponencias", "Material del congreso", "Certificado oficial"].map((item) => (
                <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-black text-ciisic-muted" key={item}>{item}</span>
              ))}
            </div>
          </div>
          <RegistrationForm />
        </section>
      </main>

      <footer className="flex flex-col justify-between gap-6 bg-slate-950 px-5 py-9 text-white/75 md:flex-row md:px-14">
        <div>
          <strong className="text-white">VIII CIISIC 2026</strong>
          <p className="mt-1">Facultad de Ingenieria - Universidad Nacional de Canete</p>
        </div>
        <address className="not-italic">San Vicente de Canete, Peru<br />informes@undc.edu.pe</address>
      </footer>
    </>
  );
}
