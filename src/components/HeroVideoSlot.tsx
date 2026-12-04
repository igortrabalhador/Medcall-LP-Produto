import { useState } from "react";
import { CLIENT_CONFIG } from "../config/content";
import { PlayIcon } from "./Icons";

export function HeroVideoSlot() {
  const [slotNoticeOpen, setSlotNoticeOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const hasVideo = Boolean(CLIENT_CONFIG.heroVideoSrc);

  const handlePlay = () => {
    if (hasVideo) {
      setPlaying(true);
    } else {
      setSlotNoticeOpen((prev) => !prev);
    }
  };

  return (
    <div className="video-slot">
      <div className="video-frame">
        {playing && hasVideo ? (
          <video
            src={CLIENT_CONFIG.heroVideoSrc}
            controls
            playsInline
            autoPlay
            width={640}
            height={360}
          />
        ) : (
          <button
            type="button"
            className="video-trigger"
            aria-expanded={slotNoticeOpen}
            aria-label="Reproduzir vídeo de depoimento do médico (45 a 60 segundos, com legenda)"
            onClick={handlePlay}
          >
            <img
              className="video-watermark"
              src="/assets/img/logo-medcall-mark.png"
              alt=""
              width={120}
              height={240}
              aria-hidden="true"
            />
            <div className="video-top-row">
              <span className="video-tag">Depoimento com legenda</span>
              <span className="video-duration">45 a 60 s</span>
            </div>

            <div className="video-center">
              <span className="video-play-circle" aria-hidden="true">
                <PlayIcon />
              </span>
              <div>
                <div className="video-title">Vídeo de depoimento do médico</div>
                <div className="video-sub">45 a 60 s, com legenda</div>
              </div>
            </div>

            <div className="video-capa">
              <span>{CLIENT_CONFIG.heroVideoDoctor}</span>
              <span>Capa do vídeo</span>
            </div>
          </button>
        )}
      </div>

      {slotNoticeOpen && !hasVideo && (
        <div className="video-slot-note" role="status">
          <span>
            Espaço reservado para o vídeo real do médico (45 a 60 s, legendado, com nome,
            especialidade e CRM na capa).
          </span>
          <button type="button" onClick={() => setSlotNoticeOpen(false)}>
            Fechar aviso
          </button>
        </div>
      )}
    </div>
  );
}
