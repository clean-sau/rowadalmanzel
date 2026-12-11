const C = { steel: '#DDE3EA', steel2: '#C3CCD7', dark: '#2A3340', glass: '#0E1218', amber: '#FF9D42', coal: '#171D26', blue: '#1769D2', slate: '#243040', slate2: '#2F3C4E' };

function Oven({ x = 0, y = 0, w = 200, h = 220, knobs = 4, heat = true }) {
  const cs = h * 0.16, dx = w * 0.08, dy = cs + h * 0.05, wy = dy + h * 0.14, wh = h - dy - h * 0.34;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="12" fill={C.steel} />
      <rect width={w} height={cs} rx="12" fill={C.steel2} />
      {Array.from({ length: knobs }, (_, i) => { const cx = (w * (i + 1)) / (knobs + 1); return <g key={i}><circle cx={cx} cy={cs / 2} r={cs * 0.3} fill={C.coal} /><rect x={cx - 1.5} y={cs / 2 - cs * 0.3} width="3" height={cs * 0.2} fill={C.amber} /></g>; })}
      <rect x={dx} y={dy} width={w - 2 * dx} height={h - dy - h * 0.06} rx="8" fill={C.dark} />
      <rect x={dx * 1.8} y={wy} width={w - 3.6 * dx} height={wh} rx="6" fill={C.glass} />
      {heat && <>
        <rect x={dx * 1.8} y={wy} width={w - 3.6 * dx} height={wh} rx="6" fill={C.amber} opacity=".2" />
        <line x1={dx * 2.4} x2={w - dx * 2.4} y1={wy + wh * 0.3} y2={wy + wh * 0.3} stroke={C.amber} strokeWidth="3" strokeLinecap="round" />
        <line x1={dx * 2.4} x2={w - dx * 2.4} y1={wy + wh * 0.7} y2={wy + wh * 0.7} stroke={C.amber} strokeWidth="3" strokeLinecap="round" />
      </>}
      <rect x={dx * 1.8} y={dy + h * 0.05} width={w - 3.6 * dx} height="6" rx="3" fill={C.amber} />
    </g>
  );
}
const Flame = ({ x, y }) => <path className="flame" transform={`translate(${x} ${y})`} d="M0 0C-9-14-3-22 0-32 3-22 9-14 0 0Z" fill={C.amber} />;
const Shadow = ({ cx = 200, cy = 292, rx = 130 }) => <ellipse cx={cx} cy={cy} rx={rx} ry="8" fill="#000" opacity=".25" />;
const Wrench = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(-40)`}>
    <rect x="-5" y="0" width="10" height="46" rx="5" fill={C.steel} />
    <circle cx="0" cy="-2" r="13" fill={C.steel} /><rect x="-5" y="-18" width="10" height="14" fill={C.slate} />
  </g>
);

export function ServiceArt({ id }) {
  let body;
  if (id === 's-electric') body = <><Oven x={95} y={28} w={210} h={252} /><path d="M330 40l-18 30h14l-8 28 24-36h-15l9-22z" fill={C.amber} /></>;
  else if (id === 's-gas') body = <><rect x="85" y="64" width="230" height="22" rx="6" fill={C.coal} /><Flame x={140} y={64} /><Flame x={200} y={64} /><Flame x={260} y={64} /><Oven x={85} y={86} w={230} h={196} knobs={3} /></>;
  else if (id === 's-builtin') body = <><rect x="55" y="14" width="290" height="274" rx="10" fill={C.slate} /><Oven x={85} y={44} w={230} h={190} /><rect x="85" y="244" width="230" height="34" rx="5" fill={C.slate2} /><rect x="170" y="256" width="60" height="5" rx="2.5" fill={C.amber} /></>;
  else if (id === 's-kitchen') body = <><rect x="20" y="10" width="360" height="54" rx="8" fill={C.slate2} /><rect x="20" y="130" width="110" height="156" rx="6" fill={C.slate} /><rect x="270" y="130" width="110" height="156" rx="6" fill={C.slate} /><rect x="14" y="122" width="122" height="12" rx="5" fill={C.steel2} /><rect x="264" y="122" width="122" height="12" rx="5" fill={C.steel2} /><Oven x={140} y={78} w={120} h={208} knobs={3} /><rect x="296" y="92" width="52" height="30" rx="5" fill={C.blue} /><rect x="290" y="86" width="64" height="8" rx="4" fill={C.steel} /></>;
  else if (id === 's-restaurant') body = <><rect x="100" y="14" width="200" height="270" rx="10" fill={C.steel} /><rect x="100" y="14" width="200" height="30" rx="10" fill={C.steel2} /><circle cx="140" cy="29" r="7" fill={C.coal} /><circle cx="170" cy="29" r="7" fill={C.coal} /><rect x="215" y="22" width="68" height="14" rx="3" fill={C.glass} /><rect x="222" y="27" width="30" height="4" fill={C.amber} />{[52, 160].map((y) => <g key={y}><rect x="114" y={y} width="172" height="100" rx="8" fill={C.dark} /><rect x="130" y={y + 22} width="140" height="62" rx="5" fill={C.glass} /><rect x="130" y={y + 22} width="140" height="62" rx="5" fill={C.amber} opacity=".2" /><rect x="130" y={y + 8} width="140" height="6" rx="3" fill={C.amber} /></g>)}<rect x="112" y="276" width="14" height="14" fill={C.coal} /><rect x="274" y="276" width="14" height="14" fill={C.coal} /></>;
  else if (id === 's-cafe') body = <><rect x="20" y="226" width="360" height="22" rx="8" fill={C.steel2} /><rect x="30" y="248" width="340" height="40" rx="6" fill={C.slate} /><Oven x={60} y={110} w={180} h={116} knobs={3} /><rect x="278" y="176" width="52" height="50" rx="8" fill={C.steel} /><path d="M330 188h14a10 10 0 010 24h-14" fill="none" stroke={C.steel} strokeWidth="6" /><path d="M292 164c-6-8 6-12 0-22M310 164c-6-8 6-12 0-22" fill="none" stroke={C.steel2} strokeWidth="4" strokeLinecap="round" opacity=".7" /></>;
  else body = <><Oven x={18} y={96} w={112} h={170} knobs={2} /><Oven x={270} y={96} w={112} h={170} knobs={2} /><Oven x={140} y={46} w={120} h={222} knobs={3} /><circle cx="200" cy="36" r="24" fill={C.amber} /><Wrench x={208} y={22} /></>;
  return <svg aria-hidden="true" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" className="pointer-events-none absolute inset-x-0 top-3 h-[62%] w-full transition duration-700 group-hover:scale-105"><Shadow />{body}</svg>;
}

export function HeroArt() {
  return (
    <svg role="img" aria-label="رسم توضيحي لفني صيانة أفران يفحص فرنًا داخل مطبخ" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <rect width="400" height="500" fill={C.slate} />
      {Array.from({ length: 9 }, (_, i) => <line key={`h${i}`} x1="0" x2="400" y1={i * 50} y2={i * 50} stroke="#fff" opacity=".06" />)}
      {Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} y1="0" y2="500" x1={i * 50} x2={i * 50} stroke="#fff" opacity=".06" />)}
      <rect x="0" y="0" width="400" height="70" fill={C.slate2} /><rect x="0" y="66" width="400" height="6" fill={C.coal} opacity=".4" />
      <rect x="0" y="410" width="400" height="90" fill="#1B2430" /><rect x="0" y="404" width="400" height="12" fill={C.steel2} />
      <Oven x={205} y={190} w={175} h={214} knobs={3} />
      <circle cx="310" cy="130" r="26" fill={C.amber} opacity=".18" /><circle cx="310" cy="130" r="14" fill={C.amber} opacity=".35" />
      <ellipse cx="105" cy="470" rx="90" ry="9" fill="#000" opacity=".3" />
      <rect x="72" y="350" width="26" height="112" rx="8" fill="#34445A" /><rect x="112" y="350" width="26" height="112" rx="8" fill="#34445A" />
      <rect x="66" y="456" width="38" height="14" rx="6" fill={C.glass} /><rect x="108" y="456" width="38" height="14" rx="6" fill={C.glass} />
      <rect x="58" y="196" width="94" height="170" rx="26" fill={C.blue} />
      <rect x="58" y="278" width="94" height="10" fill={C.amber} /><rect x="116" y="228" width="26" height="22" rx="4" fill="#0F4E9E" />
      <path d="M150 220L200 292" stroke={C.blue} strokeWidth="26" strokeLinecap="round" /><circle cx="204" cy="298" r="13" fill="#E0AC83" />
      <path d="M62 220L48 312" stroke={C.blue} strokeWidth="26" strokeLinecap="round" /><circle cx="48" cy="320" r="13" fill="#E0AC83" />
      <rect x="18" y="330" width="62" height="46" rx="6" fill={C.amber} /><path d="M34 330v-10h30v10" fill="none" stroke={C.coal} strokeWidth="5" />
      <Wrench x={212} y={262} />
      <rect x="92" y="166" width="26" height="34" fill="#E0AC83" />
      <circle cx="105" cy="140" r="34" fill="#E0AC83" />
      <path d="M69 138a36 36 0 0172 0z" fill={C.coal} /><rect x="105" y="130" width="50" height="9" rx="4" fill={C.coal} />
      <circle cx="94" cy="148" r="3" fill={C.coal} /><circle cx="118" cy="148" r="3" fill={C.coal} /><path d="M95 163q10 8 20 0" fill="none" stroke={C.coal} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
