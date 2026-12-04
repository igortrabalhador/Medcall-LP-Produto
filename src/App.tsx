import { useState } from "react";
import { ComparisonTable } from "./components/ComparisonTable";
import { DiagnosticForm } from "./components/DiagnosticForm";
import { FaqAccordion } from "./components/FaqAccordion";
import { Header } from "./components/Header";
import { HeroVideoSlot } from "./components/HeroVideoSlot";
import {
  ArrowDiagonalIcon,
  PlayIcon,
  SectionBadge,
} from "./components/Icons";
import { PrivacyModal } from "./components/PrivacyModal";
import { PortalShowcase } from "./components/PortalShowcase";
import { VideoModal, type ActiveVideo } from "./components/VideoModal";
import {
  ONBOARDING_STEPS,
  PROJECT_PILLARS,
  TESTIMONIAL_SLOTS,
  type TestimonialSlot,
} from "./config/content";
import { asset } from "./lib/asset";
import { useMotion } from "./motion/useMotion";

function TestimonialCard({
  slot,
  onOpenVideo,
}: {
  slot: TestimonialSlot;
  onOpenVideo: (video: ActiveVideo) => void;
}) {
  const src = asset(slot.videoSrc);
  const poster = asset(slot.posterSrc);

  const openModal = () =>
    onOpenVideo({
      title: slot.doctorName,
      subtitle: slot.specialtyCrm,
      src,
      poster,
    });

  return (
    <article className="case-card case-card-horizontal">
      <button
        type="button"
        className="case-thumb-9x16"
        aria-label={`Assistir depoimento em vídeo de ${slot.doctorName}`}
        onClick={openModal}
      >
        <img
          src={poster}
          alt={slot.doctorName}
          width={720}
          height={1280}
          loading="lazy"
          decoding="async"
        />
        <span className="thumb-corner-badge" aria-hidden="true">
          <PlayIcon />
          <span>{slot.duration}</span>
        </span>
      </button>

      <div className="case-body">
        <div className="case-head">
          <h3>{slot.doctorName}</h3>
          <div className="case-meta">{slot.specialtyCrm}</div>
        </div>
        <p className="case-quote">{slot.quote}</p>
        <button
          type="button"
          className="case-watch-link"
          onClick={openModal}
        >
          <PlayIcon />
          <span>Assistir depoimento completo</span>
        </button>
      </div>
    </article>
  );
}

export function App() {
  useMotion();
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<ActiveVideo | null>(null);

  return (
    <>
      <Header />

      <main id="conteudo-principal">
        {/* Bloco 1. Topo */}
        <section className="sec dark hero" id="topo">
          <div className="hero-glow" id="heroGlow" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-left">
              <h1 className="h1 hero-enter">
                Você indica a cirurgia.{" "}
                <span className="gt">
                  Nós conduzimos a jornada do seu paciente da indicação ao pós-operatório.
                </span>
              </h1>

              <p className="hero-sub hero-enter hero-enter-d1">
                Pare de ser um médico amador entregando seus pacientes para quem não tem estrutura.
              </p>

              <div className="hero-enter hero-enter-d2">
                <HeroVideoSlot onOpenVideo={setActiveVideo} />
              </div>
            </div>

            <div className="hero-enter hero-enter-d1">
              <DiagnosticForm
                instanceId="topo"
                onOpenPrivacy={() => setPrivacyOpen(true)}
              />
            </div>
          </div>
        </section>

        {/* Bloco 2. Médico amador x médico com a Medcall */}
        <section className="sec light" id="comparativo">
          <div className="wrap">
            <div className="sec-head">
              <SectionBadge>Comparativo</SectionBadge>
              <h2 className="h2">
                Médico amador x{" "}
                <span className="gt">médico com a Medcall.</span>
              </h2>
            </div>

            <ComparisonTable />
          </div>
        </section>

        {/* Bloco 3. Um projeto para estruturar a jornada do seu paciente cirúrgico */}
        <section className="sec dark-flat" id="projeto">
          <div className="wrap">
            <div className="sec-head">
              <SectionBadge>Concierge Cirúrgico</SectionBadge>
              <h2 className="h2">
                Um projeto para estruturar{" "}
                <span className="gt">a jornada do seu paciente cirúrgico.</span>
              </h2>
              <p className="project-duration">Projeto com duração de seis meses.</p>
            </div>

            <div className="pillars-grid">
              {PROJECT_PILLARS.map((pillar, idx) => (
                <article
                  key={pillar.id}
                  className={`pillar-card ${
                    pillar.highlight ? "pillar-card-green" : "pillar-card-dark"
                  } ${idx < 2 ? "pillar-card-featured" : ""}`}
                >
                  <span className="pillar-num">{pillar.num}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>

            <div className="project-footer-note">
              <p>
                A equipe atua em seu nome, com o tom e os protocolos aprovados por você.
              </p>
              <a className="btn btn-primary" href="#agendar" data-magnetic>
                Quero agendar minha reunião
                <ArrowDiagonalIcon />
              </a>
            </div>
          </div>
        </section>

        {/* Bloco 4. Como começa */}
        <section className="sec light" id="como-comeca">
          <div className="wrap">
            <div className="sec-head">
              <SectionBadge>Como começa</SectionBadge>
              <h2 className="h2">
                Da reunião de diagnóstico à{" "}
                <span className="gt">operação acompanhada.</span>
              </h2>
            </div>

            <div className="start-track-wrap">
              <div className="start-rail" aria-hidden="true">
                <span className="start-rail-fill" id="startRailFill" />
              </div>

              <ol className="start-steps">
                {ONBOARDING_STEPS.map((step) => (
                  <li className="start-step" key={step.num}>
                    <span className="start-step-num">{step.num}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="start-banner">
              <p>
                <span className="gt">Você aprova os protocolos,</span> a decisão clínica é sempre
                sua e os dados dos pacientes são tratados conforme a LGPD.
              </p>
              <a className="btn btn-primary" href="#agendar" data-magnetic>
                Agendar diagnóstico
                <ArrowDiagonalIcon />
              </a>
            </div>
          </div>
        </section>

        {/* Bloco 5. Provas (Depoimentos + Portal 24h + Sócias) */}
        <section className="sec dark" id="provas">
          <div className="wrap">
            <div className="sec-head">
              <SectionBadge>Provas</SectionBadge>
              <h2 className="h2">
                Médicos que já operam com a{" "}
                <span className="gt">jornada organizada.</span>
              </h2>
            </div>

            <div className="cases-grid">
              {TESTIMONIAL_SLOTS.map((slot) => (
                <TestimonialCard
                  key={slot.id}
                  slot={slot}
                  onOpenVideo={setActiveVideo}
                />
              ))}
            </div>

            <div className="portal-showcase" id="portal">
              <PortalShowcase />
            </div>

            <div className="founders-band">
              <div className="founders-pics">
                <figure className="founder-card">
                  <div className="founder-photo-wrap">
                    <img
                      src={asset("assets/img/sarah.jpg")}
                      alt="Sarah Maia, fundadora da MedCall"
                      width={800}
                      height={1245}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption>
                    <b>Sarah Maia</b>
                    <span>Fundadora · Comercial e jornada do paciente</span>
                  </figcaption>
                </figure>

                <figure className="founder-card">
                  <div className="founder-photo-wrap">
                    <img
                      src={asset("assets/img/danila.jpg")}
                      alt="Danila Maia, cofundadora da MedCall"
                      width={800}
                      height={1200}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption>
                    <b>Danila Maia</b>
                    <span>Cofundadora · Gestão financeira e jurídica</span>
                  </figcaption>
                </figure>
              </div>

              <div className="founders-copy">
                <span className="eyebrow" style={{ color: "var(--green-text)" }}>
                  Quem está por trás
                </span>
                <h3 className="h2" style={{ fontSize: "clamp(1.65rem, 1.2rem + 1.4vw, 2.3rem)" }}>
                  Presença humana por trás de{" "}
                  <span className="gt">cada etapa cirúrgica.</span>
                </h3>
                <p className="lede">
                  A MedCall atua nos bastidores para devolver tempo ao cirurgião, conduzindo a
                  jornada do paciente com método, portal 24 horas e padrão de atendimento aprovado
                  por você.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bloco 6. Perguntas frequentes */}
        <section className="sec light" id="duvidas">
          <div className="wrap faq-grid">
            <div className="faq-sticky">
              <SectionBadge>Dúvidas</SectionBadge>
              <h2 className="h2">
                Perguntas <span className="gt">frequentes.</span>
              </h2>
              <p className="lede">
                Respostas diretas sobre como a equipe atua junto ao seu consultório, secretária e
                hospitais.
              </p>
            </div>

            <FaqAccordion />
          </div>
        </section>

        {/* Bloco 7. Chamada final + Footer */}
        <section className="sec dark-flat final-sec" id="agendar">
          <div className="wrap">
            <div className="final-grid">
              <div className="final-copy">
                <SectionBadge>Próximo passo</SectionBadge>
                <h2 className="h2">
                  Agende sua reunião <span className="gt">de diagnóstico.</span>
                </h2>
                <p className="lede">
                  Veja o que acontece após enviar os seus dados:
                </p>

                <ul className="next-steps-list">
                  <li>
                    <span className="next-steps-badge">1</span>
                    <div>
                      <strong>Quem entra em contato</strong>
                      <span>
                        Um especialista em operação cirúrgica da MedCall fala diretamente com você
                        pelo WhatsApp informado.
                      </span>
                    </div>
                  </li>
                  <li>
                    <span className="next-steps-badge">2</span>
                    <div>
                      <strong>Em quanto tempo</strong>
                      <span>Retorno em até 1 dia útil para confirmar o melhor horário.</span>
                    </div>
                  </li>
                  <li>
                    <span className="next-steps-badge">3</span>
                    <div>
                      <strong>Duração da reunião</strong>
                      <span>
                        Cerca de 30 minutos para mapear sua rotina cirúrgica, hospitais e fluxo
                        ideal.
                      </span>
                    </div>
                  </li>
                </ul>
              </div>

              <DiagnosticForm
                instanceId="final"
                onOpenPrivacy={() => setPrivacyOpen(true)}
              />
            </div>

            <footer className="site-footer">
              <div className="footer-brand">
                <img
                  src={asset("assets/img/logo-medcall-white.png")}
                  alt="MedCall Concierge Médica"
                  width={126}
                  height={28}
                  loading="lazy"
                />
                <span className="footer-tagline">
                  Gestão invisível. <b>Impacto visível.</b>
                </span>
              </div>

              <div className="footer-links">
                <a
                  href="https://medcallconciergemedica.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  medcallconciergemedica.com.br
                </a>
                <a href="mailto:medcallsolucoes@gmail.com">medcallsolucoes@gmail.com</a>
                <span>@medcall.oficial</span>
                <button type="button" onClick={() => setPrivacyOpen(true)}>
                  Política de Privacidade (LGPD)
                </button>
              </div>
            </footer>
          </div>
        </section>
      </main>

      <div className="sticky-mobile" id="stickyMobileCta">
        <a className="btn btn-primary btn-block" href="#agendar">
          Quero agendar minha reunião
        </a>
      </div>

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}

export default App;
