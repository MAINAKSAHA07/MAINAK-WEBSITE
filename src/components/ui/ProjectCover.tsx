import type { CoverMotif, Pastel } from '../../data/projects';
import { cssVar } from '../../utils/pastel';

interface Props {
  motif: CoverMotif;
  color: Pastel;
  className?: string;
  label?: string;
}

/** Illustrated pastel cover. Swap for a real screenshot whenever one exists. */
const ProjectCover = ({ motif, color, className = '', label }: Props) => {
  const ink = cssVar(color, true);
  const paper = 'rgb(var(--surface))';

  return (
    <svg
      viewBox="0 0 400 250"
      className={className}
      role="img"
      aria-label={label ?? `${motif} illustration`}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="250" fill={cssVar(color)} />
      <g>{MOTIFS[motif](ink, paper)}</g>
    </svg>
  );
};

type Draw = (ink: string, paper: string) => JSX.Element;

const MOTIFS: Record<CoverMotif, Draw> = {
  care: (ink, paper) => (
    <>
      {/* Chat window: member question, assistant answer, a booked callback card */}
      <rect x="92" y="34" width="216" height="182" rx="22" fill={paper} opacity="0.9" />
      <rect x="176" y="56" width="110" height="26" rx="13" fill={ink} opacity="0.85" />
      <rect x="114" y="94" width="128" height="12" rx="6" fill={ink} opacity="0.35" />
      <rect x="114" y="112" width="96" height="12" rx="6" fill={ink} opacity="0.35" />
      <rect x="114" y="140" width="172" height="52" rx="12" fill={ink} opacity="0.12" />
      <circle cx="136" cy="166" r="12" fill={ink} />
      <rect x="157" y="155" width="84" height="9" rx="4.5" fill={ink} opacity="0.7" />
      <rect x="157" y="170" width="58" height="9" rx="4.5" fill={ink} opacity="0.4" />
      <path d="M131 166 l4 4 l7 -8" stroke={paper} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Care badge */}
      <circle cx="322" cy="58" r="24" fill={ink} />
      <rect x="318" y="46" width="8" height="24" rx="2" fill={paper} />
      <rect x="310" y="54" width="24" height="8" rx="2" fill={paper} />
    </>
  ),
  agents: (ink, paper) => {
    const lanes = [76, 125, 174];
    return (
      <>
        {/* Work item → three agent containers → merged result */}
        <rect x="30" y="100" width="70" height="50" rx="12" fill={paper} />
        <rect x="44" y="114" width="42" height="7" rx="3.5" fill={ink} opacity="0.7" />
        <rect x="44" y="128" width="28" height="7" rx="3.5" fill={ink} opacity="0.4" />
        {lanes.map((y, i) => (
          <g key={y}>
            <path d={`M100 125 C 130 125 130 ${y} 160 ${y}`} stroke={ink} strokeWidth="2.5" fill="none" opacity="0.5" />
            <rect x="160" y={y - 20} width="80" height="40" rx="10" fill={paper} />
            <circle cx="180" cy={y} r="8" fill={ink} opacity={1 - i * 0.2} />
            <rect x="194" y={y - 4} width="32" height="8" rx="4" fill={ink} opacity="0.35" />
            <path d={`M240 ${y} C 270 ${y} 270 125 300 125`} stroke={ink} strokeWidth="2.5" fill="none" opacity="0.5" />
          </g>
        ))}
        <circle cx="328" cy="125" r="28" fill={ink} />
        <path d="M316 125 l8 8 l16 -17" stroke={paper} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  },
  calendar: (ink, paper) => (
    <>
      <rect x="110" y="40" width="180" height="170" rx="18" fill={paper} />
      <rect x="110" y="40" width="180" height="36" rx="18" fill={ink} opacity="0.9" />
      <rect x="110" y="58" width="180" height="18" fill={ink} opacity="0.9" />
      {Array.from({ length: 16 }).map((_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const picked = i === 6;
        const busy = [1, 9, 12].includes(i);
        return (
          <rect
            key={i}
            x={128 + col * 38}
            y={90 + row * 28}
            width="30"
            height="20"
            rx="6"
            fill={ink}
            opacity={picked ? 1 : busy ? 0.35 : 0.12}
          />
        );
      })}
      <path d="M210 154 l5 5 l9 -10" stroke={paper} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="306" cy="190" r="22" fill={ink} />
      <path d="M306 178 c-7 0 -11 5 -11 10 c0 8 11 16 11 16 s11 -8 11 -16 c0 -5 -4 -10 -11 -10z" fill={paper} />
    </>
  ),
  sunrise: (ink, paper) => (
    <>
      {[110, 84, 58].map((r, i) => (
        <circle key={r} cx="200" cy="230" r={r} fill={i === 2 ? ink : 'none'} stroke={ink} strokeWidth="2" opacity={i === 2 ? 0.9 : 0.35 + i * 0.15} />
      ))}
      {Array.from({ length: 9 }).map((_, i) => {
        const a = Math.PI + (i + 1) * (Math.PI / 10);
        return (
          <line
            key={i}
            x1={200 + Math.cos(a) * 130}
            y1={230 + Math.sin(a) * 130}
            x2={200 + Math.cos(a) * 150}
            y2={230 + Math.sin(a) * 150}
            stroke={ink}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.5"
          />
        );
      })}
      {[0, 1, 2, 3, 4, 5, 6].map((d) => (
        <circle key={d} cx={92 + d * 36} cy="40" r="9" fill={d < 5 ? ink : paper} opacity={d < 5 ? 0.85 : 1} />
      ))}
    </>
  ),
  waveform: (ink, paper) => {
    const heights = [18, 34, 60, 92, 70, 120, 84, 140, 96, 64, 110, 76, 44, 88, 58, 30, 48, 22];
    return (
      <>
        <rect x="58" y="44" width="284" height="162" rx="81" fill={paper} opacity="0.65" />
        {heights.map((h, i) => (
          <rect key={i} x={84 + i * 13.5} y={125 - h / 2} width="7" height={h} rx="3.5" fill={ink} opacity={0.45 + (h / 140) * 0.55} />
        ))}
        <circle cx="342" cy="58" r="20" fill={ink} />
        <path d="M334 52 q8 -8 16 0 M330 46 q12 -12 24 0" stroke={paper} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </>
    );
  },
  ticket: (ink, paper) => (
    <g transform="rotate(-8 200 125)">
      <path
        d="M80 70 h240 a10 10 0 0 1 10 10 v24 a20 20 0 0 0 0 42 v24 a10 10 0 0 1 -10 10 h-240 a10 10 0 0 1 -10 -10 v-24 a20 20 0 0 0 0 -42 v-24 a10 10 0 0 1 10 -10z"
        fill={paper}
      />
      <line x1="250" y1="78" x2="250" y2="172" stroke={ink} strokeWidth="2.5" strokeDasharray="5 7" opacity="0.5" />
      <rect x="96" y="92" width="110" height="14" rx="7" fill={ink} opacity="0.9" />
      <rect x="96" y="116" width="80" height="10" rx="5" fill={ink} opacity="0.35" />
      <rect x="96" y="136" width="60" height="10" rx="5" fill={ink} opacity="0.35" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <rect key={i} x={266 + (i % 3) * 16} y={100 + Math.floor(i / 3) * 16} width="12" height="12" rx="2" fill={ink} opacity={[0, 2, 4, 6, 7].includes(i) ? 0.9 : 0.25} />
      ))}
    </g>
  ),
  floorplan: (ink, paper) => (
    <>
      <rect x="70" y="36" width="260" height="178" rx="20" fill={paper} />
      {[
        [120, 86, true],
        [200, 86, false],
        [280, 86, true],
        [120, 164, false],
        [200, 164, true],
        [280, 164, false],
      ].map(([x, y, busy], i) =>
        i % 2 === 0 ? (
          <circle key={i} cx={x as number} cy={y as number} r="24" fill={ink} opacity={busy ? 0.85 : 0.18} />
        ) : (
          <rect key={i} x={(x as number) - 24} y={(y as number) - 20} width="48" height="40" rx="10" fill={ink} opacity={busy ? 0.85 : 0.18} />
        ),
      )}
      <rect x="306" y="20" width="64" height="38" rx="10" fill={ink} />
      <rect x="316" y="31" width="30" height="6" rx="3" fill={paper} />
      <rect x="316" y="42" width="44" height="6" rx="3" fill={paper} opacity="0.7" />
    </>
  ),
  sensor: (ink, paper) => (
    <>
      <rect x="54" y="88" width="64" height="74" rx="14" fill={paper} />
      <rect x="282" y="88" width="64" height="74" rx="14" fill={paper} />
      <circle cx="86" cy="125" r="12" fill={ink} />
      <circle cx="314" cy="125" r="12" fill={ink} />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M128 ${125 + (i - 1) * 22} q18 -26 36 0 t36 0 t36 0 t36 0`}
          stroke={ink}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          opacity={0.9 - i * 0.25}
        />
      ))}
      <text x="200" y="214" textAnchor="middle" fill={ink} fontFamily="Geist Mono, monospace" fontSize="15" opacity="0.85">
        500 Hz
      </text>
    </>
  ),
};

export default ProjectCover;
