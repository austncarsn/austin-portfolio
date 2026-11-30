import './studio-marks.css';

type MarkName = 'counterform' | 'serial-section' | 'selvedge' | 'intaglio' | 'gazpacho';

export default function StudioMark({ name }: { name: MarkName }) {
  return <span aria-hidden="true" className={`studio-mark studio-mark--${name}`} />;
}
