export default function SectionHeading({ id, title, detail }: { id: string; title: string; detail?: string }) {
  return <header className="section-heading">
    <h2 id={id}>{title.toUpperCase()}</h2>
    {detail && <p>{detail}</p>}
  </header>;
}
