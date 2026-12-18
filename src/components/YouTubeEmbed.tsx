import { useState } from "react";
import { useI18n } from "../i18n";

/**
 * A YouTube video that costs nothing until it's played: a thumbnail and a play button, swapped for
 * the player (youtube-nocookie.com) on click. Without JavaScript it's a plain link to YouTube.
 */
export default function YouTubeEmbed({ id }: { id: string }) {
  const { t } = useI18n();
  const [playing, setPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${id}`;

  return (
    <figure className="video">
      <div className="video-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={t("blog.video")}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <a
            href={watchUrl}
            className="video-poster group"
            onClick={(e) => {
              e.preventDefault();
              setPlaying(true);
            }}
          >
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="video-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="30" height="30">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            </span>
            <span className="sr-only">{t("blog.playVideo")}</span>
          </a>
        )}
      </div>
      <figcaption>
        <a href={watchUrl} target="_blank" rel="noopener noreferrer">
          {t("blog.watchOnYouTube")} ↗
        </a>
      </figcaption>
    </figure>
  );
}
