import type { ReactNode } from 'react';

type SectionHeadingProps = { id: string; title: string; detail?: ReactNode; icon?: ReactNode };

export default function SectionHeading({ id, title, detail, icon }: SectionHeadingProps) {
  return <header className="section-heading">
    <h2 id={id}>{icon}{title.toUpperCase()}</h2>
    {detail && <p>{detail}</p>}
  </header>;
}
