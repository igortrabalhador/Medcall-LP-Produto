import { useEffect, useRef } from "react";

export interface ActiveVideo {
  title: string;
  subtitle: string;
  src: string;
  poster: string;
}

interface VideoModalProps {
  video: ActiveVideo | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!video) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (videoRef.current) {
        videoRef.current.pause();
      }
      prevFocus?.focus?.();
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="video-modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="video-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="videoModalTitle"
      >
        <div className="video-modal-head">
          <div>
            <h2 id="videoModalTitle">{video.title}</h2>
            <p>{video.subtitle}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="video-modal-close"
            onClick={onClose}
          >
            Fechar
          </button>
        </div>

        <div className="video-modal-player">
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            controls
            playsInline
            autoPlay
            width={720}
            height={1280}
          />
        </div>
      </div>
    </div>
  );
}
