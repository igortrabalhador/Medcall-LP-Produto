import { useState } from "react";
import { JOURNEY_STAGES } from "../config/content";

export function SurgicalJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const stage = JOURNEY_STAGES[activeIndex];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % JOURNEY_STAGES.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + JOURNEY_STAGES.length) % JOURNEY_STAGES.length);
    }
  };

  return (
    <div>
      <div className="journey-toolbar">
        <p className="lede">
          Cada etapa abre em duas linhas: o que a Medcall faz e o que você deixa de fazer.
        </p>
        <button
          type="button"
          className="journey-mode-btn"
          aria-pressed={showAll}
          onClick={() => setShowAll((prev) => !prev)}
        >
          {showAll ? "Voltar ao modo por etapa" : "Ver todas as 8 etapas"}
        </button>
      </div>

      {!showAll ? (
        <>
          <div
            className="journey-tabs"
            role="tablist"
            aria-label="Etapas da jornada cirúrgica"
            onKeyDown={handleKeyDown}
          >
            {JOURNEY_STAGES.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  id={`tab-${item.id}`}
                  type="button"
                  role="tab"
                  className="journey-tab"
                  aria-selected={selected}
                  aria-controls={`panel-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="journey-tab-num">{idx + 1}</span>
                  <span className="journey-tab-label">{item.title}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`panel-${stage.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${stage.id}`}
            className="journey-panel"
          >
            <div className="journey-panel-head">
              <div className="journey-panel-title">
                <span className="journey-step-badge">Etapa {stage.number} de 08</span>
                <h3 className="h3">{stage.title}</h3>
              </div>

              <div className="journey-panel-nav">
                <button
                  type="button"
                  className="journey-nav-btn"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                >
                  Etapa anterior
                </button>
                <button
                  type="button"
                  className="journey-nav-btn"
                  disabled={activeIndex === JOURNEY_STAGES.length - 1}
                  onClick={() =>
                    setActiveIndex((i) => Math.min(JOURNEY_STAGES.length - 1, i + 1))
                  }
                >
                  Próxima etapa
                </button>
              </div>
            </div>

            <div className="journey-two-rows">
              <div className="journey-row journey-row-medcall">
                <span className="journey-row-tag">O que a Medcall faz</span>
                <p>{stage.medcallDoes}</p>
              </div>
              <div className="journey-row journey-row-doctor">
                <span className="journey-row-tag">O que o médico deixa de fazer</span>
                <p>{stage.doctorStopsDoing}</p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="journey-all-grid">
          {JOURNEY_STAGES.map((item, idx) => (
            <article className="journey-all-card" key={item.id}>
              <h3>
                {idx + 1}. {item.title}
              </h3>
              <dl>
                <div>
                  <dt>O que a Medcall faz</dt>
                  <dd>{item.medcallDoes}</dd>
                </div>
                <div>
                  <dt>O que o médico deixa de fazer</dt>
                  <dd>{item.doctorStopsDoing}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      )}

      <div className="journey-bottom-pair">
        <article className="pair-card pair-card-dark">
          <span className="eyebrow">Como você acompanha</span>
          <h3 className="h3">Relatório periódico com cirurgias e pendências</h3>
          <p>
            Você recebe visão organizada de cada paciente indicado, etapa atual, documentos
            pendentes e autorizações em andamento, sem precisar cobrar ninguém.
          </p>
        </article>

        <article className="pair-card pair-card-green">
          <span className="eyebrow">Como o paciente é tratado</span>
          <h3 className="h3">Equipe atua em seu nome</h3>
          <p>
            Toda a comunicação segue o tom e os protocolos que você aprovar. Para o paciente, é o
            cuidado contínuo do seu consultório em cada etapa.
          </p>
        </article>
      </div>
    </div>
  );
}
