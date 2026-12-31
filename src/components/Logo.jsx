import { useId } from 'react';
import { Link } from 'react-router-dom';

/** NativePilot emblem — the V Pilot parachute, engineered for controlled flight rather than emergency recovery.
 *  Canopy = V Pilot expertise · five steering lines = identity, device integrity, personal data, approval, evidence ·
 *  basket lamp = continuous operation · basket = your desktop estate · N = NativePilot · green check = validated integrity. */
export function Emblem({ className = 'h-12 w-12', reversed = false, float = false, animate = false, ...rest }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [s1, s2, s3] = reversed ? ['#6FA3D8', '#3E78B5', '#4F89C4'] : ['#2A5F96', '#102F51', '#1C4A7A'];
  const rig = reversed ? '#FFFFFF' : '#102F51';
  const core = reversed ? '#FFFFFF' : '#102F51';
  const mono = reversed ? '#102F51' : '#FFFFFF';
  const hem = reversed ? '#102F51' : '#F7F5F0';
  const strings = ['M16 74 L74 140', 'M58 84 L87 140', 'M100 82 L100 106', 'M142 84 L113 140', 'M184 74 L126 140'];
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" {...rest}>
      <defs>
        <linearGradient id={`l${uid}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={s1} /><stop offset="1" stopColor={s2} /></linearGradient>
        <linearGradient id={`m${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E3C996" /><stop offset="1" stopColor="#B08A4E" /></linearGradient>
        <linearGradient id={`r${uid}`} x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor={s1} /><stop offset="1" stopColor={s3} /></linearGradient>
        <radialGradient id={`f${uid}`} cx="50%" cy="75%" r="65%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.45" stopColor="#9BE7F5" /><stop offset="1" stopColor="#00A9C6" /></radialGradient>
        <radialGradient id={`g${uid}`} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#00A9C6" stopOpacity="0.55" /><stop offset="1" stopColor="#00A9C6" stopOpacity="0" /></radialGradient>
      </defs>
      <g className={float ? 'emblem-float' : ''}>
        <path d="M100 10 L16 74 Q38 68 58 84 Z" fill={`url(#l${uid})`} />
        <path d="M100 10 L58 84 Q79 72 100 82 Q121 72 142 84 Z" fill={`url(#m${uid})`} />
        <path d="M100 10 L142 84 Q162 68 184 74 Z" fill={`url(#r${uid})`} />
        <path d="M16 74 Q38 68 58 84 Q79 72 100 82 Q121 72 142 84 Q162 68 184 74" fill="none" stroke={hem} strokeWidth="2.5" strokeLinejoin="round" />
        {strings.map((d, i) => <path key={d} d={d} stroke={rig} strokeWidth="2.8" strokeLinecap="round" className={animate ? 'emblem-string' : ''} style={animate ? { '--d': `${i * 120}ms` } : undefined} />)}
        <circle cx="100" cy="132" r="24" fill={`url(#g${uid})`} className="emblem-glow" />
        <polygon points="74,140 126,140 138,164 126,188 74,188 62,164" fill={core} />
        <ellipse cx="100" cy="140" rx="19" ry="4.5" fill="none" stroke="#00A9C6" strokeWidth="2" />
        <path d="M100 108 C89 121 88 133 100 141 C112 133 111 121 100 108Z" fill={`url(#f${uid})`} stroke={hem} strokeWidth="1.2" className="emblem-flame" />
        <polygon points="85,151 92,151 108,172 108,151 115,151 115,183 108,183 92,162 92,183 85,183" fill={mono} />
        <circle cx="127" cy="182" r="10" fill="#5AA83C" stroke={hem} strokeWidth="2.5" />
        <polyline points="122,182 126,186 132,178" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function Wordmark({ reversed = false, className = 'h-10' }) {
  return (
    <svg viewBox="0 0 300 86" className={className} role="img" aria-label="NativePilot">
      <text x="0" y="52" fontFamily="Inter, Segoe UI, Arial, sans-serif" fontSize="58" fontWeight="800" fill={reversed ? '#FFFFFF' : '#102F51'} textLength="294" lengthAdjust="spacingAndGlyphs">Native<tspan fill={reversed ? '#D9BE8C' : '#B08A4E'}>Pilot</tspan></text>
      <text x="3" y="82" fontFamily="Inter, Segoe UI, Arial, sans-serif" fontSize="19" fontWeight="700" fill={reversed ? '#9FB4C9' : '#607286'} textLength="288" lengthAdjust="spacing">PILOTED DESKTOPS</text>
    </svg>
  );
}

export default function Logo({ reversed = false, className = '' }) {
  return (
    <Link to="/" aria-label="NativePilot home" className={`brand-link inline-flex shrink-0 items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 ${className}`}>
      <Emblem className="emblem h-[52px] w-[52px]" reversed={reversed} animate />
      <Wordmark reversed={reversed} className="h-[36px] w-auto" />
    </Link>
  );
}
