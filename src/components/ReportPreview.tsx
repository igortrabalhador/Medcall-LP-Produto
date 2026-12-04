import { useState } from "react";
import { SAMPLE_REPORT_CASES } from "../config/content";

type FilterKey = "todas" | "autorizacao" | "pendencia" | "confirmada" | "concluidas";

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: "todas", label: "Todas" },
  { key: "autorizacao", label: "Em autorização" },
  { key: "pendencia", label: "Com pendência" },
  { key: "confirmada", label: "Confirmadas" },
  { key: "concluidas", label: "Concluídas" },
];

export function ReportPreview() {
  const [filter, setFilter] = useState<FilterKey>("todas");

  const visibleCases =
    filter === "todas"
      ? SAMPLE_REPORT_CASES
      : SAMPLE_REPORT_CASES.filter((item) => item.status === filter);

  return (
    <div className="report-card">
      <div className="report-head">
        <div>
          <h3>Exemplo do portal de acompanhamento 24 horas</h3>
          <p className="micro" style={{ margin: "4px 0 0" }}>
            Você acompanha cada paciente a qualquer momento, com status das cirurgias e pendências.
          </p>
        </div>
        <span className="report-label">Exemplo ilustrativo · Dados fictícios</span>
      </div>

      <div className="report-filters" role="group" aria-label="Filtrar casos do portal">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className="filter-pill"
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visibleCases.length > 0 ? (
        <div className="report-rows" aria-live="polite">
          {visibleCases.map((item) => (
            <div className="report-row" key={item.id}>
              <span className="report-case-id">{item.id}</span>
              <div className="report-case-info">
                <div className="report-case-stage">{item.stage}</div>
                <div className="report-case-action">{item.nextAction}</div>
              </div>
              <span
                className={`report-status ${
                  item.status === "confirmada"
                    ? "report-status-ok"
                    : item.status === "pendencia"
                      ? "report-status-warn"
                      : "report-status-info"
                }`}
              >
                {item.statusLabel}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="report-empty" aria-live="polite">
          <p>Nenhuma cirurgia concluída neste recorte de exemplo.</p>
          <button
            type="button"
            className="filter-pill"
            onClick={() => setFilter("todas")}
          >
            Ver todas as etapas
          </button>
        </div>
      )}
    </div>
  );
}
