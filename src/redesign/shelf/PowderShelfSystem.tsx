import { useId } from 'react';

/** Matte finish on the same three-tier proportions as the preserved chrome shelf. */
export default function PowderShelfSystem() {
  const shadowId = `powder-shelf-shadow-${useId()}`;
  const levels = [60, 190, 320];
  return <svg className="powder-shelf" viewBox="0 -36 340 408" width="340" height="408" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <defs>
      <filter id={shadowId} x="-15%" y="-80%" width="130%" height="300%" colorInterpolationFilters="sRGB">
        <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#262621" floodOpacity="var(--shelf-shadow-opacity)" />
      </filter>
    </defs>
    <g strokeLinejoin="round">
      {[20, 320].map(x => <g key={x}>
        <rect x={x - 2.5} y="26" width="5" height="328" rx="2.5" fill="#ECEBE5" stroke="#CFD0C7" strokeWidth="0.8" />
        <path d={`M ${x - 1} 29 V 351`} stroke="#FFFEFA" strokeWidth="1.2" />
        {[26, 354].map(y => <g key={y}>
          <circle cx={x} cy={y} r="4" fill="#F4F3EE" stroke="#C7C8BF" strokeWidth="0.8" />
          <path d={`M ${x - 1.2} ${y} H ${x + 1.2}`} stroke="#B4B6AC" strokeWidth="0.7" />
        </g>)}
      </g>)}
      {levels.map(y => <g key={y}>
        <path d={`M 20 ${y + 4} H 44 M 296 ${y + 4} H 320`} stroke="#D4D5CC" strokeWidth="4" strokeLinecap="round" />
        <path d={`M 20 ${y + 3} H 44 M 296 ${y + 3} H 320`} stroke="#F4F3EE" strokeWidth="2" strokeLinecap="round" />
        <g filter={`url(#${shadowId})`}>
          <path d={`M 33 ${y - 6} H 307 L 312 ${y} H 28 Z`} fill="#FFFEFA" stroke="#D4D5CC" strokeWidth="0.7" />
          <path d={`M 28 ${y} H 312 V ${y + 7} Q 312 ${y + 8} 311 ${y + 8} H 29 Q 28 ${y + 8} 28 ${y + 7} Z`} fill="#F4F3EE" stroke="#D4D5CC" strokeWidth="0.7" />
          <path d={`M 29 ${y + 6} H 311`} stroke="#C83A2B" strokeWidth="1.6" strokeLinecap="round" />
          <path d={`M 29 ${y + 0.8} H 311`} stroke="#FFFEFA" strokeWidth="1" />
        </g>
        {[20, 320].map(x => <circle key={x} cx={x} cy={y + 3} r="3.1" fill="#F4F3EE" stroke="#C7C8BF" strokeWidth="0.8" />)}
      </g>)}
    </g>
  </svg>;
}
