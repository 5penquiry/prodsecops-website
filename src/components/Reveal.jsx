import { useReveal } from '../lib/motion';

export default function Reveal({ as: Tag = 'div', delay = 0, variant = '', className = '', children, ...rest }) {
  const ref = useReveal();
  return <Tag ref={ref} className={`reveal ${variant} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>{children}</Tag>;
}
