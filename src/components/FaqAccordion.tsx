import { useState } from "react";
import { FAQ_ITEMS } from "../config/content";
import { PlusIcon } from "./Icons";

export function FaqAccordion() {
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set([FAQ_ITEMS[0].id]));

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="faq-list">
      {FAQ_ITEMS.map((item) => {
        const isOpen = openIds.has(item.id);
        const btnId = `btn-${item.id}`;
        const panelId = `panel-${item.id}`;

        return (
          <div className="qa-item" key={item.id}>
            <button
              id={btnId}
              type="button"
              className="qa-btn"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(item.id)}
            >
              <span>{item.question}</span>
              <span className="qa-pm" aria-hidden="true">
                <PlusIcon />
              </span>
            </button>

            <div
              id={panelId}
              className="qa-panel"
              role="region"
              aria-labelledby={btnId}
              data-open={isOpen}
            >
              <div className="qa-panel-inner">
                <div className="qa-answer">
                  {item.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {item.bullets && (
                    <ul>
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {item.closing && <p>{item.closing}</p>}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
