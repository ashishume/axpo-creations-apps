import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

type SaveDataNavigator = Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
};

/**
 * A silent looping 9:16 clip that downloads and plays only while most of it is on screen.
 * `name` is the file name in public/: <name>-av1.mp4, <name>.mp4 and <name>.webp (the first frame).
 * Tapping the clip pauses it; a play button shows only when it is not going to play by itself.
 */
export default function JourneyClip({
  name,
  label,
  av1 = "av01.0.04M.08",
  threshold = 0.6,
}: {
  name: string;
  label: string;
  av1?: string;
  threshold?: number;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const wanted = useRef(true);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    // React does not write the muted attribute into pre-rendered HTML, and browsers only autoplay muted video.
    element.muted = true;
    const connection = (navigator as SaveDataNavigator).connection;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      connection?.saveData ||
      connection?.effectiveType?.includes("2g")
    ) {
      wanted.current = false;
      setStopped(true);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) element.pause();
        else if (wanted.current)
          element.play().catch((error: DOMException) => {
            // Autoplay refused, for example in iOS Low Power Mode.
            if (error.name === "NotAllowedError") setStopped(true);
          });
      },
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    wanted.current = element.paused;
    if (element.paused) element.play().catch(() => setStopped(true));
    else {
      element.pause();
      setStopped(true);
    }
  };

  return (
    <div className="j-clip">
      <video
        ref={video}
        poster={`/${name}.webp`}
        preload="none"
        loop
        muted
        playsInline
        disablePictureInPicture
        aria-label={label}
        onPlaying={() => setStopped(false)}
      >
        <source src={`/${name}-av1.mp4`} type={`video/mp4; codecs="${av1}"`} />
        <source src={`/${name}.mp4`} type='video/mp4; codecs="avc1.640028"' />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={`${stopped ? "Play" : "Pause"} clip: ${label}`}
      >
        {stopped && <Play size={26} fill="currentColor" />}
      </button>
    </div>
  );
}
