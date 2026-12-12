import type { Lang } from "./copy";
import { CodeBlock } from "./code-block";
import { HOME_COPY } from "./copy";
import { ScorePlayer } from "./score-player";

const BASE_PATH: Record<Lang, string> = {
  en: "",
  zh: "/zh",
};

const CODE_SNIPPET = `const { svg, loadResult } = useScore();
const { play, seek } = usePlayback(midiBase64, timeMap, onTime);
useNoteHighlight(containerRef, activeNotes, getElementAttr);
useAutoScroll(containerRef, currentMeasureId, playing);`;

export function HomePage({ lang }: { lang: Lang }) {
  const copy = HOME_COPY[lang];
  const base = BASE_PATH[lang];

  return (
    <div className="mp-home">
      <section className="mp-hero">
        <div>
          <p className="mp-eyebrow">{copy.eyebrow}</p>
          <h1 className="mp-title">{copy.title}</h1>
          <p className="mp-lede">{copy.lede}</p>
          <div className="mp-install">
            <span className="mp-install-label">install</span>
            {copy.install}
          </div>
          <div className="mp-actions">
            <a className="mp-btn mp-btn--primary" href={`${base}/demo`}>
              {copy.actions.demo}
            </a>
            <a className="mp-btn mp-btn--ghost" href={`${base}/guide/start/getting-started`}>
              {copy.actions.docs}
            </a>
          </div>
        </div>
        <div>
          <ScorePlayer
            caption={copy.player.caption}
            lang={lang}
            manifestUrl="/demo/fur-elise/manifest.json"
            meta={copy.player.meta}
            title={copy.player.title}
          />
        </div>
      </section>

      <section className="mp-section">
        <p className="mp-kicker">{copy.sections[0].kicker}</p>
        <h2 className="mp-h2">{copy.sections[0].title}</h2>
        <p className="mp-body">{copy.code.body}</p>
        <CodeBlock
          code={CODE_SNIPPET}
          copiedLabel={copy.code.copied}
          copyLabel={copy.code.copy}
          filename="player.ts"
        />
        <p className="mp-note">{copy.code.note}</p>
      </section>

      <section className="mp-section">
        <p className="mp-kicker">{copy.sections[1].kicker}</p>
        <h2 className="mp-h2">{copy.sections[1].title}</h2>
        <p className="mp-body">{copy.architecture.body}</p>
        <div className="mp-flow">
          {copy.architecture.steps.map(step => (
            <div className="mp-flow-step" key={step.title}>
              <h4>{step.title}</h4>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
        <p className="mp-note">{copy.architecture.constraint}</p>
      </section>

      <section className="mp-section">
        <p className="mp-kicker">{copy.sections[2].kicker}</p>
        <h2 className="mp-h2">{copy.whyTitle}</h2>
        <div className="mp-why">
          {copy.why.map(item => (
            <div key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mp-section">
        <h2 className="mp-h2">{copy.useCasesTitle}</h2>
        <div className="mp-cards">
          {copy.useCases.map(item => (
            <div className="mp-card" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mp-section">
        <h2 className="mp-h2">{copy.faqTitle}</h2>
        <div className="mp-faq">
          {copy.faq.map(item => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="mp-footer">
        <span>{copy.footer}</span>
        <a href="https://github.com/muse-player/muse-player">GitHub</a>
      </footer>
    </div>
  );
}
