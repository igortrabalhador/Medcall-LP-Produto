import { useEffect, useRef, useState } from "react";
import { CLIENT_CONFIG } from "../config/content";
import { asset } from "../lib/asset";
import { PlayIcon } from "./Icons";

export function PortalShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [interactive, setInteractive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const src = asset(CLIENT_CONFIG.portalVideoSrc);
  const poster = asset(CLIENT_CONFIG.portalVideoPoster);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || interactive) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [interactive]);

  const handleActivate = () => {
    const video = videoRef.current;
    setInteractive(true);
    if (!video) return;
    video.muted = false;
    video.loop = false;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  return (
    <div className="portal-feature">
      <div className="portal-feature-head">
        <div>
          <span className="eyebrow portal-eyebrow">Portal 24 horas</span>
          <h3>
            Acompanhe cada paciente e cada etapa{" "}
            <span className="gt">em tempo real.</span>
          </h3>
          <p>
            Acesso exclusivo para ver o status das cirurgias, honorários, pendências e tirar
            dúvidas com a Cora a qualquer momento.
          </p>
        </div>
        <span className="portal-pill">
          Apresentação · {CLIENT_CONFIG.portalVideoDuration}
        </span>
      </div>

      <div className="portal-video-stage">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          width={848}
          height={480}
          playsInline
          preload="metadata"
          muted={!interactive}
          loop={!interactive}
          controls={interactive}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {!interactive && (
          <button
            type="button"
            className={`portal-video-hit${isPlaying ? " is-previewing" : ""}`}
            aria-label="Assistir apresentação do portal MedCall com som"
            onClick={handleActivate}
          >
            {isPlaying ? (
              <span className="portal-sound-pill">
                <PlayIcon />
                <span>Assistir com som · {CLIENT_CONFIG.portalVideoDuration}</span>
              </span>
            ) : (
              <span className="portal-play-center">
                <span className="portal-play-circle" aria-hidden="true">
                  <PlayIcon />
                </span>
                <span>Assistir apresentação ({CLIENT_CONFIG.portalVideoDuration})</span>
              </span>
            )}
          </button>
        )}
      </div>

      <ul className="portal-feature-highlights">
        <li>
          <strong>Status da jornada</strong>
          <span>Da entrada do paciente ao pós-operatório em um clique.</span>
        </li>
        <li>
          <strong>Honorários e conversão</strong>
          <span>Visão consolidada das cirurgias realizadas e valores a receber.</span>
        </li>
        <li>
          <strong>Assistente Cora</strong>
          <span>Pergunte sobre qualquer paciente ou peça relatórios no seu contexto.</span>
        </li>
      </ul>
    </div>
  );
}
