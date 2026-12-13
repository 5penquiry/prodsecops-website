const ICONS = {
  identity: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0',
  devices: 'M3 5h14v10H3zM1 19h18M20 8h3v11h-3z',
  cloud: 'M7 18h10a4 4 0 0 0 .7-7.94A6 6 0 0 0 6.1 9.5 4.3 4.3 0 0 0 7 18Z',
  apps: 'M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14',
  desk: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3zM20 19a3 3 0 0 1-3 3h-4',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  check: 'M5 12l4 4 10-10',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  layers: 'M12 3l9 5-9 5-9-5 9-5Zm-9 9l9 5 9-5M3 16l9 5 9-5',
  doc: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  lock: 'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
  cycle: 'M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3M18 3v4h-4M6 21v-4h4',
  alert: 'M12 3l10 18H2zM12 10v5M12 18h.01',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  x: 'M6 6l12 12M18 6L6 18',
};
export function Icon({ name, className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name] || ICONS.shield} />
    </svg>
  );
}
export default Icon;
