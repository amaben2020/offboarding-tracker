import type { ReactNode } from "react";

interface TrackerTemplateProps {
  banner?: ReactNode;
  summary: ReactNode;
  sidebar: ReactNode;
  main: ReactNode;
  overlay?: ReactNode;
}

/** Page skeleton only: where things go, not what they are. */
export function TrackerTemplate({
  banner,
  summary,
  sidebar,
  main,
  overlay,
}: TrackerTemplateProps) {
  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <span className="logo" aria-hidden="true">
            OT
          </span>
          <div>
            <h1>Offboarding Tracker</h1>
            <p>
              Exits, clearances and final pay in one place. Saved in this
              browser.
            </p>
          </div>
        </div>
      </header>
      <main className="page">
        {banner}
        {summary}
        <div className="layout">
          <aside className="panel form-panel">{sidebar}</aside>
          <section className="list-section">{main}</section>
        </div>
      </main>
      {overlay}
    </>
  );
}
