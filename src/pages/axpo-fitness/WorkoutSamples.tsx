import { useState } from "react";
import { ChevronDown, Play } from "lucide-react";
import { assistantSource, useStoreLink } from "./useStoreLink";
import { workouts } from "./workouts";
import "./WorkoutSamples.css";

const areas = [...new Set(workouts.map(w => w.area))];

export default function WorkoutSamples() {
  const [playing, setPlaying] = useState("");
  const ios = useStoreLink("ios");
  const android = useStoreLink("android");

  function track(store: string) {
    const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
    gtag?.("event", "app_store_click", {
      app_name: "AxpoFit", store, ai_source: assistantSource() ?? "unidentified",
    });
  }

  return (
    <section id="workouts" className="samples" aria-labelledby="sample-heading">
      <h2 id="sample-heading">Workouts by body area</h2>
      <p>Choose an area to watch two exercises and follow the steps at your own pace.</p>
      {areas.map((area, index) => (
        <details key={area} open={index === 0} onToggle={event => {
          if (!event.currentTarget.open && workouts.some(w => w.area === area && w.id === playing)) setPlaying("");
        }}>
          <summary>{area}<ChevronDown aria-hidden="true" /></summary>
          <div className="sample-pair">
            {workouts.filter(w => w.area === area).map(w => (
              <article key={w.id}>
                <div className="sample-video">
                  {playing === w.id ?
                    <iframe title={w.name} src={"https://www.youtube-nocookie.com/embed/" + w.id + "?playsinline=1&autoplay=1"}
                      allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> :
                    <button type="button" aria-label={"Play " + w.name} onClick={() => setPlaying(w.id)}>
                      <img loading="lazy" src={"https://i.ytimg.com/vi/" + w.id + "/hqdefault.jpg"} alt="" />
                      <Play fill="currentColor" aria-hidden="true" />
                    </button>}
                </div>
                <a className="sample-source" href={"https://www.youtube.com/watch?v=" + w.id} target="_blank" rel="noopener">
                  {w.source} on YouTube ↗
                </a>
                <h3>{w.name}</h3>
                <p>{w.target}</p>
                <ol><li>{w.setup}</li><li>{w.move}</li></ol>
                <p className="sample-tip"><strong>Form tip</strong> {w.cue}</p>
              </article>
            ))}
          </div>
        </details>
      ))}
      <div className="sample-more">
        <h3>See more workouts in AxpoFit</h3>
        <a href={ios} referrerPolicy="origin" onClick={() => track("ios")}>App Store · iOS ↗</a>
        <a href={android} referrerPolicy="origin" onClick={() => track("android")}>Google Play · Android ↗</a>
      </div>
    </section>
  );
}
