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

  const openModal = () =>
    onOpenVideo({
      title: CLIENT_CONFIG.heroVideoDoctor,
      subtitle: `Depoimento real · ${CLIENT_CONFIG.heroVideoDuration}`,
      src,
      poster,
    });

  return (
    <div className="hero-testimonial">
      <button
        type="button"
        className="hero-testimonial-thumb"
        aria-label={`Assistir depoimento em vídeo de ${CLIENT_CONFIG.heroVideoDoctor}`}
        onClick={openModal}
      >
        <img
          src={poster}
          alt={CLIENT_CONFIG.heroVideoDoctor}
          width={720}
          height={1280}
          fetchPriority="high"
          decoding="async"
        />
        <span className="thumb-corner-badge" aria-hidden="true">
          <PlayIcon />
          <span>1:36</span>
        </span>
      </button>

      <div className="hero-testimonial-body">
        <p className="hero-testimonial-quote">{CLIENT_CONFIG.heroVideoQuote}</p>

        <div className="hero-testimonial-meta">
          <span className="hero-testimonial-doctor">
            <strong>Dr. João Pedro Andrade</strong>
            <span>Urologista</span>
          </span>

          <button
            type="button"
            className="hero-testimonial-link"
            onClick={openModal}
          >
            <PlayIcon />
            <span>Assistir depoimento (1m36s)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
