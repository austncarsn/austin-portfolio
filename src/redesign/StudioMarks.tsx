import SectionHeading from './SectionHeading';
import './studio-marks.css';

const marks = [
  {
    id: 'intaglio',
    name: 'Intaglio',
    caption: 'A cameo cut from a single silhouette.',
    alt: 'Left-facing profile with a wave cut through the hair and a diagonal neckline.',
  },
  {
    id: 'counterform',
    name: 'Counterform',
    caption: 'Two initials share one upright.',
    alt: 'Black A and C joined along the stem of the A.',
  },
  {
    id: 'gazpacho',
    name: 'Gazpacho',
    caption: 'The studio hamster, in heeled boots.',
    alt: 'Round-cheeked hamster stepping forward with one boot raised.',
  },
  {
    id: 'serial-section',
    name: 'Serial Section',
    caption: 'Three tissue sections on one glass slide.',
    alt: 'Angled microscope slide holding three organic shapes with changing centers.',
  },
  {
    id: 'selvedge',
    name: 'Selvedge',
    caption: 'Three loops drawn from rib knit.',
    alt: 'Three bands loop over and under one another in a row.',
  },
] as const;

export default function StudioMarks() {
  return (
    <section id="studio-marks" className="page-section studio-marks" aria-labelledby="studio-marks-heading" tabIndex={-1}>
      <SectionHeading id="studio-marks-heading" title="Studio marks" />
      <div className="marks-gallery">
        {marks.map(mark => (
          <figure key={mark.id} className={`mark-plate mark-${mark.id}`}>
            <img
              src={`/assets/studio-marks/${mark.id}.svg`}
              alt={mark.alt}
              width="512"
              height="512"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <h3>{mark.name}</h3>
              <p>{mark.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
