import { CLIENT_CONFIG } from "../config/content";
import { asset } from "../lib/asset";
import { PlayIcon } from "./Icons";
import type { ActiveVideo } from "./VideoModal";

interface HeroVideoSlotProps {
  onOpenVideo: (video: ActiveVideo) => void;
}

export function HeroVideoSlot({ onOpenVideo }: HeroVideoSlotProps) {
  const src = asset(CLIENT_CONFIG.heroVideoSrc);
  const poster = asset(CLIENT_CONFIG.heroVideoPoster);

  return (
    <div className="hero-video-card">
      <button
        type="button"
        className="hero-video-thumb"
        aria-label={`Assistir depoimento em vídeo de ${CLIENT_CONFIG.heroVideoDoctor}`}
        onClick={() =>
          onOpenVideo({
            title: CLIENT_CONFIG.heroVideoDoctor,
            subtitle: `Depoimento real · ${CLIENT_CONFIG.heroVideoDuration}`,
            src,
            poster,
          })
        }
      >
        <img
          src={poster}
          alt={CLIENT_CONFIG.heroVideoDoctor}
          width={720}
          height={1280}
          fetchPriority="high"
          decoding="async"
        />
        <span className="hero-video-play" aria-hidden="true">
          <PlayIcon />
        </span>
      </button>

      <div className="hero-video-info">
        <div className="hero-video-meta">
          <span className="video-tag">Depoimento real</span>
          <span className="video-duration">{CLIENT_CONFIG.heroVideoDuration}</span>
        </div>

        <p className="hero-video-quote">{CLIENT_CONFIG.heroVideoQuote}</p>

        <div className="hero-video-footer">
          <span className="hero-video-doctor">{CLIENT_CONFIG.heroVideoDoctor}</span>
          <button
            type="button"
            className="hero-video-cta"
            onClick={() =>
              onOpenVideo({
                title: CLIENT_CONFIG.heroVideoDoctor,
                subtitle: `Depoimento real · ${CLIENT_CONFIG.heroVideoDuration}`,
                src,
                poster,
              })
            }
          >
            Assistir depoimento
          </button>
        </div>
      </div>
    </div>
  );
}
