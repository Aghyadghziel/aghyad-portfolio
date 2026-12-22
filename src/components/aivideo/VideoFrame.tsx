"use client";

import { useEffect, useRef, useState } from "react";
import classNames from "classnames";
import type { AiVideo } from "@/resources/ai-video";
import styles from "./VideoFrame.module.scss";

/** Only one piece plays at a time: starting one pauses the rest. */
const PLAY_EVENT = "aivideo:play";

interface VideoFrameProps {
  video: AiVideo;
  /** Larger play control and title for the featured film. */
  large?: boolean;
}

/**
 * A poster with a play control that swaps itself for the real player on
 * click. Nothing loads until someone asks for it, so a page of fourteen films
 * costs fourteen JPEGs, not fourteen videos.
 */
export function VideoFrame({ video, large = false }: VideoFrameProps) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onOtherPlay = (event: Event) => {
      if ((event as CustomEvent<string>).detail === video.slug) return;
      if (video.youtube) setPlaying(false);
      else videoRef.current?.pause();
    };
    window.addEventListener(PLAY_EVENT, onOtherPlay);
    return () => window.removeEventListener(PLAY_EVENT, onOtherPlay);
  }, [video.slug, video.youtube]);

  const announce = () => {
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: video.slug }));
  };

  const start = () => {
    setPlaying(true);
    announce();
  };

  return (
    <div className={classNames(styles.frame, styles[video.shape], large && styles.large)}>
      {playing && video.youtube ? (
        <iframe
          className={styles.media}
          src={`https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0&modestbranding=1`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : playing && video.src ? (
        // biome-ignore lint/a11y/useMediaCaption: AI films without caption tracks; on-screen text carries the words.
        <video
          ref={videoRef}
          className={styles.media}
          src={video.src}
          poster={video.poster}
          controls
          autoPlay
          playsInline
          preload="auto"
          onPlay={announce}
        />
      ) : (
        <button type="button" className={styles.poster} onClick={start}>
          {/* biome-ignore lint/performance/noImgElement: static poster, sized by its frame. */}
          <img src={video.poster} alt="" loading="lazy" decoding="async" />
          <span className={styles.play} aria-hidden="true" />
          <span className={styles.visuallyHidden}>
            Play {video.title}, {video.length}
          </span>
          <span className={styles.length} aria-hidden="true">
            {video.length}
          </span>
        </button>
      )}
    </div>
  );
}
