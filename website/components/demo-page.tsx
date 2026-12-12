import "@muse-player/component/style.css";
import type { Lang } from "./copy";
import { DEMO_COPY } from "./copy";
import { ScorePlayer } from "./score-player";

const HOME_PATH: Record<Lang, string> = {
  en: "/",
  zh: "/zh/",
};

export function DemoPage({ lang }: { lang: Lang }) {
  const copy = DEMO_COPY[lang];

  return (
    <div className="mp-shell">
      <div className="mp-demo-head">
        <a className="mp-caption" href={HOME_PATH[lang]}>
          ←
          {" "}
          {copy.back}
        </a>
        <p className="mp-kicker">{copy.kicker}</p>
        <h1 className="mp-demo-title">{copy.title}</h1>
        <p className="mp-lede">{copy.lede}</p>
      </div>
      <ScorePlayer
        controls="library"
        lang={lang}
        manifestUrl="/demo/moonlight/manifest.json"
        wide
      />
      <p className="mp-note">{copy.note}</p>
    </div>
  );
}
