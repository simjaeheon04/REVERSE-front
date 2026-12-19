import { useId, type ReactNode } from "react";
import type { HomeAccent } from "../HomeSection.styles";
import * as S from "./HeroKeypad.styles";

// Project the top face and the two visible edges with the same axes.
const plane = "matrix(.84 -.35 .55 .58 0 0)";
const project = (x: number, y: number) => [x * .84 + y * .55, y * .58 - x * .35];

function Shell({ width, height, depth, radius, bevel, side, face, children }: {
  children?: ReactNode;
  width: number;
  height: number;
  depth: number;
  radius: number;
  bevel: number;
  side: string;
  face: string;
}) {
  // Trace the edge from the leftmost rounded corner, across the front, to the right.
  function edge(inset: number, z: number, direction: 1 | -1) {
    const x = width / 2 - inset;
    const y = height / 2 - inset;
    const point = (u: number, v: number) => {
      const [px, py] = project(u, v);
      return `${px} ${py + z}`;
    };
    const r = radius;
    const points = [
      point(-x + .17*r, -y + .45*r), point(-x, -y + .7*r), point(-x, -y + r),
      point(-x, y - r), point(-x, z === 0 ? y - .4*r : y), point(-x + r, y),
      point(x - r, y), point(x - .6*r, y), point(x - .17*r, y - .45*r),
    ];
    if (direction === -1) points.reverse();
    const [a,b,c,d,e,f,g,h,i] = points;
    return `${a} Q${b} ${c} L${d} Q${e} ${f} L${g} Q${h} ${i}`;
  }
  const clipId = useId();
  const outline = `M${edge(bevel, 0, 1)} L${edge(0, depth, -1)} Z`;
  const surface = (
    <rect transform={plane} x={bevel - width/2} y={bevel - height/2}
      width={width - bevel*2} height={height - bevel*2} rx={radius} />
  );
  const body = (
    <>
      <path d={outline} fill={side} />
      <g fill={face} stroke="white" strokeOpacity=".65" strokeWidth="1.6">{surface}</g>
      {children}
    </>
  );
  if (!children) return body;

  // Keep the hit area and bottom edge fixed while the cap travels down.
  return (
    <S.Switch>
      <clipPath id={clipId}><path d={outline} />{surface}</clipPath>
      <g clipPath={`url(#${clipId})`}><g>{body}</g></g>
      <rect transform={plane} x={-width/2} y={-height/2}
        width={width} height={height} rx={radius} fill="transparent" />
    </S.Switch>
  );
}

function Key({ col, row, wide = false, accent, children }: {
  col: number;
  row: number;
  wide?: boolean;
  accent?: HomeAccent;
  children: ReactNode;
}) {
  const [x, y] = project(126 * col, 63 * row);
  const ink = accent ? `var(--home-${accent})` : "#233b5a";
  return (
    <g transform={`translate(${x} ${y - 45})`}>
      <Shell width={wide ? 246 : 120} height={120} depth={48} radius={17} bevel={9}
        side={wide ? "url(#enter-edge)" : "url(#key-edge)"}
        face={wide ? "url(#enter-top)" : "url(#key-top)"}>
        <g transform={plane} fill="none" stroke={wide ? "white" : ink}
          strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
          {children}
        </g>
      </Shell>
    </g>
  );
}

function Materials() {
  return (
    <defs>
      <linearGradient id="key-top" x2=".3" y2="1">
        <stop stopColor="#fff" />
        <stop offset=".7" stopColor="#f5f9ff" />
        <stop offset="1" stopColor="#e6eef9" />
      </linearGradient>
      <linearGradient id="key-edge">
        <stop stopColor="#cedbed" />
        <stop offset=".29" stopColor="#e2ebf7" />
        <stop offset=".39" stopColor="#f2f8ff" />
        <stop offset=".48" stopColor="#c3d1e7" />
        <stop offset=".88" stopColor="#a9bcd6" />
        <stop offset="1" stopColor="#899fbe" />
      </linearGradient>
      <linearGradient id="enter-top" x2=".65" y2="1">
        <stop stopColor="#7dd3ff" />
        <stop offset=".55" stopColor="#49adff" />
        <stop offset="1" stopColor="#2883fa" />
      </linearGradient>
      <linearGradient id="enter-edge">
        <stop stopColor="#318cf5" />
        <stop offset=".18" stopColor="#60b8ff" />
        <stop offset=".245" stopColor="#85d9ff" />
        <stop offset=".31" stopColor="#2273ee" />
        <stop offset=".85" stopColor="#1255c1" />
        <stop offset="1" stopColor="#144ca4" />
      </linearGradient>
      <linearGradient id="case-edge">
        <stop stopColor="#c2d3e9" />
        <stop offset=".21" stopColor="#f1f8ff" />
        <stop offset=".3" stopColor="#d7e6f9" />
        <stop offset=".36" stopColor="#b5cae7" />
        <stop offset=".9" stopColor="#abc2de" />
        <stop offset="1" stopColor="#d7e8fd" />
      </linearGradient>
    </defs>
  );
}

export default function HeroKeypad() {
  return (
    <S.Art aria-hidden="true">
      <S.Board viewBox="-300 -235 600 470" fill="none" focusable="false">
        <Materials />
        <g transform="translate(0 5)">
          <Shell width={420} height={294} depth={39} radius={34} bevel={0}
            side="url(#case-edge)" face="url(#key-top)" />
          <g transform={plane}>
            <rect x="-193" y="-130" width="386" height="260" rx="21" fill="#455a78"
              stroke="#c2d2e5" strokeWidth="4" />
          </g>
          <g transform="matrix(.84 -.35 0 1 91 105)">
            <rect x="0" y="-3" width="32" height="6" rx="3" fill="#6285ad" />
            <rect x="1" y="-2" width="30" height="4" rx="2" fill="#96f3ff" />
            {[49, 61, 73].map(x => <circle key={x} cx={x} r="2.8" fill="#6784aa" />)}
          </g>
        </g>
        <Key col={1} row={-1} accent="mint">
          <path d="M-12 -13 -26 0 -12 13 M12 -13 26 0 12 13 M5 -20 -5 20" />
        </Key>
        <Key col={0} row={-1} accent="coral">
          <path d="M-10 -20 Q-18 -20 -18 -12 T-25 0 Q-18 0 -18 9 T-10 20 M10 -20 Q18 -20 18 -12 T25 0 Q18 0 18 9 T10 20" />
        </Key>
        <Key col={-1} row={-1} accent="blue">
          <path d="M-22 -13 -8 0 -22 13 M1 13H22" />
        </Key>
        <Key col={.5} row={1} wide>
          <text x="-85" y="10" fontFamily="Arial, sans-serif" fontWeight="700"
            fontSize="28" letterSpacing="-1" stroke="none" fill="white">REVERSE</text>
          <path d="M87 -13 V5 H60 M70 -5 60 5 70 15" strokeWidth={4.5} />
        </Key>
        <Key col={-1} row={1}>
          <path d="M-10 -10H10V10H-10Z M-10 -10h-7a7 7 0 1 1 7 -7v7 M10 -10v-7a7 7 0 1 1 7 7h-7 M10 10h7a7 7 0 1 1 -7 7v-7 M-10 10v7a7 7 0 1 1 -7 -7h7" strokeWidth={5} />
        </Key>
      </S.Board>
    </S.Art>
  );
}
