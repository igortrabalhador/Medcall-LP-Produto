import { COMPARISON_ROWS } from "../config/content";
import { CheckIcon, CloseXIcon } from "./Icons";

export function ComparisonTable() {
  return (
    <div className="comp-wrap" role="region" aria-label="Comparativo entre médico amador e médico com a Medcall">
      <div className="comp-head" aria-hidden="true">
        <div className="comp-col-title comp-col-alert">Médico amador</div>
        <div className="comp-col-title comp-col-medcall">Médico com a Medcall</div>
      </div>

      <div className="comp-rows">
        {COMPARISON_ROWS.map((row) => (
          <div className="comp-row" key={row.amateur}>
            <div className="comp-cell comp-cell-alert">
              <span className="comp-mobile-tag">Médico amador</span>
              <div className="comp-cell-inner">
                <span className="comp-icon comp-icon-alert" aria-hidden="true">
                  <CloseXIcon />
                </span>
                <span>{row.amateur}</span>
              </div>
            </div>

            <div className="comp-cell comp-cell-medcall">
              <span className="comp-mobile-tag">Médico com a Medcall</span>
              <div className="comp-cell-inner">
                <span className="comp-icon comp-icon-medcall" aria-hidden="true">
                  <CheckIcon />
                </span>
                <span>{row.medcall}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
