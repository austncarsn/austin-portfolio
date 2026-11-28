import React from "react";

interface PlaybookHeroProps {
  onCopyTemplate: () => void;
  onScrollToStuck: () => void;
}

export default function PlaybookHero({
  onCopyTemplate,
  onScrollToStuck,
}: PlaybookHeroProps): React.ReactElement {
  return (
    <section className="playbook-hero" id="overview">
      <h1>AI Agent Playbook</h1>
      <p className="subtitle">
        A simple, no-nonsense guide to getting high-quality code from AI coding tools without the
        constant headache of arguing or fixing broken dependencies.
      </p>

      <div className="playbook-actions">
        <button type="button" className="pb-btn primary" onClick={onCopyTemplate}>
          Get AGENTS.md Template
        </button>
        <button type="button" className="pb-btn" onClick={onScrollToStuck}>
          View Fixes for Stuck AI
        </button>
      </div>
    </section>
  );
}
