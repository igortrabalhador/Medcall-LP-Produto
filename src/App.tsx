import { useState } from "react";
import { DiagnosticForm } from "./components/DiagnosticForm";
import { FaqAccordion } from "./components/FaqAccordion";
import { Header } from "./components/Header";
import { HeroVideoSlot } from "./components/HeroVideoSlot";
import {
  ArrowDiagonalIcon,
  CheckIcon,
  CloseXIcon,
  PlayIcon,
  SectionBadge,
} from "./components/Icons";
import { PrivacyModal } from "./components/PrivacyModal";
import { ReportPreview } from "./components/ReportPreview";
import { SurgicalJourney } from "./components/SurgicalJourney";
import { VideoModal, type ActiveVideo } from "./components/VideoModal";
import {
  FIT_CRITERIA,
  ONBOARDING_STEPS,
  PAIN_ITEMS,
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

  return (
    <article className="case-card case-card-horizontal">
      <button
        type="button"
        className="case-thumb-9x16"
        aria-label={`Assistir depoimento em vídeo de ${slot.doctorName}`}
        onClick={() =>
          onOpenVideo({
            title: slot.doctorName,
            subtitle: slot.specialtyCrm,
            src,
            poster,
          })
        }
      >
        <img
          src={poster}
          alt={slot.doctorName}
          width={720}
          height={1280}
          loading="lazy"
          decoding="async"
        />
        <span className="case-play-circle" aria-hidden="true">
          <PlayIcon />
        </span>
      </button>

      <div className="case-body">
        <span className="case-chip">{slot.label}</span>
        <div>
          <h3>{slot.doctorName}</h3>
          <div className="case-meta">{slot.specialtyCrm}</div>
        </div>
        <p className="case-quote">{slot.quote}</p>
        <button
          type="button"
          className="case-watch-btn"
          onClick={() =>
            onOpenVideo({
              title: slot.doctorName,
              subtitle: slot.specialtyCrm,
              src,
              poster,
            })
          }
        >
          Assistir depoimento completo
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
        {/* 1. Topo (Primeira tela) */}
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
                Documentação, autorizações, agendamentos e acompanhamento,{" "}
                <b>com o seu padrão.</b>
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

        {/* 2. A dor (Reconhecimento) */}
        <section className="sec light" id="dor">
          <div className="wrap">
            <div className="sec-head">
              <SectionBadge>Reconhecimento</SectionBadge>
              <h2 className="h2">
                Entre a indicação e o centro cirúrgico,{" "}
                <span className="gt">algo se perde.</span>
              </h2>
            </div>

            <div className="pain-grid">
              {PAIN_ITEMS.map((item) => (
                <article className="pain-item" key={item.num}>
                  <span className="pain-num">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Como funciona (Bloco central) */}
        <section className="sec dark-flat" id="jornada">
          <div className="wrap">
            <div className="sec-head">
              <SectionBadge>Como funciona</SectionBadge>
              <h2 className="h2">
                A jornada do seu paciente,{" "}
                <span className="gt">etapa por etapa.</span>
              </h2>
            </div>

            <SurgicalJourney />
          </div>
        </section>

        {/* 4. Como começa (Reduz o medo) */}
        <section className="sec light" id="como-comeca">
          <div className="wrap">
            <div className="sec-head">
              <SectionBadge>Como começa</SectionBadge>
              <h2 className="h2">
                Da reunião à <span className="gt">operação rodando.</span>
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
                <span className="gt">Você aprova os protocolos</span> e continua no comando.
              </p>
              <a className="btn btn-primary" href="#agendar" data-magnetic>
                Agendar diagnóstico
                <ArrowDiagonalIcon />
              </a>
            </div>
          </div>
        </section>

        {/* 5. Para quem é (Filtro) */}
        <section className="sec dark" id="para-quem">
          <div className="wrap">
            <div className="sec-head">
              <SectionBadge>Para quem é</SectionBadge>
              <h2 className="h2">
                Estrutura pensada para quem tem{" "}
                <span className="gt">rotina cirúrgica ativa.</span>
              </h2>
            </div>

            <div className="fit-grid">
              <div className="fit-col fit-yes">
                <span className="eyebrow">É para você se</span>
                <ul>
                  {FIT_CRITERIA.yes.map((item) => (
                    <li key={item}>
                      <span className="fit-mark fit-mark-yes" aria-hidden="true">
                        <CheckIcon />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="fit-col fit-no">
                <span className="eyebrow">Ainda não é para você se</span>
                <ul>
                  {FIT_CRITERIA.no.map((item) => (
                    <li key={item}>
                      <span className="fit-mark fit-mark-no" aria-hidden="true">
                        <CloseXIcon />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Prova (Depoimentos + Hospitais + Exemplo de Relatório) */}
        <section className="sec light" id="prova">
          <div className="wrap">
            <div className="sec-head">
              <SectionBadge>Prova</SectionBadge>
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

            <div className="proof-strip">
              <div className="hospitals-card">
                <span className="eyebrow" style={{ color: "var(--green-deep)" }}>
                  Hospitais e operadoras
                </span>
                <h3>Hospitais autorizados</h3>
                <p>
                  Não temos restrição de hospital nem de operadora. Abaixo ficam os logotipos
                  institucionais após autorização formal de uso de marca.
                </p>
                <div className="hospital-slots" aria-label="Espaços reservados para logos de hospitais autorizados">
                  <div className="hospital-slot">Logo hospital autorizado 1</div>
                  <div className="hospital-slot">Logo hospital autorizado 2</div>
                  <div className="hospital-slot">Logo hospital autorizado 3</div>
                  <div className="hospital-slot">Logo hospital autorizado 4</div>
                </div>
              </div>

              <ReportPreview />
            </div>
          </div>
        </section>

        {/* 7. Quem está por trás (Confiança) */}
        <section className="sec dark-flat" id="quem-somos">
          <div className="wrap founders-grid">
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
              <SectionBadge>Quem está por trás</SectionBadge>
              <h2 className="h2">
                Quem cuida da jornada <span className="gt">do seu paciente.</span>
              </h2>
              <p className="lede">
                A MedCall existe para devolver tempo ao médico cirurgião, conduzindo os bastidores
                da jornada do paciente com inteligência invisível e presença humana.
              </p>
              <p className="lede">
                Você cuida de vidas e das decisões clínicas. Nossa equipe assume documentação,
                autorizações, agendamentos e acompanhamento no seu padrão.
              </p>

              <div className="founders-list">
                <p>
                  <b>Sarah Maia:</b> lidera a estrutura comercial, o atendimento humanizado ao
                  paciente e os indicadores de conversão e jornada.
                </p>
                <p>
                  <b>Danila Maia:</b> advogada, lidera a governança de processos, protocolos
                  documentais e a gestão financeira da operação.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Dúvidas (Objeções) */}
        <section className="sec light" id="duvidas">
          <div className="wrap faq-grid">
            <div className="faq-sticky">
              <SectionBadge>Dúvidas</SectionBadge>
              <h2 className="h2">
                Perguntas sobre a <span className="gt">operação no dia a dia.</span>
              </h2>
              <p className="lede">
                Respostas diretas sobre como a equipe atua junto ao seu consultório, secretária e
                hospitais.
              </p>
            </div>

            <FaqAccordion />
          </div>
        </section>

        {/* 9. Chamada final + Footer */}
        <section className="sec dark final-sec" id="agendar">
          <div className="wrap">
            <div className="final-grid">
              <div className="final-copy">
                <SectionBadge>Próximo passo</SectionBadge>
                <h2 className="h2">
                  Agende sua reunião <span className="gt">de diagnóstico.</span>
                </h2>
                <p className="lede">
                  Veja exatamente o que acontece depois de enviar o formulário:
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
                        Cerca de 30 minutos para entender sua rotina, seus hospitais e desenhar o
                        fluxo ideal.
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
