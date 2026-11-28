const AI_SYSTEMS = [
  {
    title: "Prompt systems",
    description: "Reusable instruction structures for AI assisted design and generation.",
  },
  {
    title: "AI interfaces",
    description: "Human centered tools for reviewing, refining, and acting on model outputs.",
  },
  {
    title: "Design evaluation",
    description: "Rubrics, critique patterns, and quality checks for generated interfaces.",
  },
  {
    title: "Frontend prototypes",
    description: "React based product experiments with polished interaction and visual systems.",
  },
] as const;

export function AISystems(): JSX.Element {
  return (
    <section className="ai-systems" aria-labelledby="ai-systems-heading">
      <div className="ai-systems-inner">
        <h2 className="ai-systems-label" id="ai-systems-heading">
          AI systems I design
        </h2>
        <ul className="ai-systems-grid" role="list">
          {AI_SYSTEMS.map((item) => (
            <li key={item.title} className="ai-systems-block">
              <span className="ai-systems-block-title">{item.title}</span>
              <span className="ai-systems-block-desc">{item.description}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
