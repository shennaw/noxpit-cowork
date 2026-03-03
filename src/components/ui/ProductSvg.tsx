export default function ProductSvg({ type, size = 100 }: { type: string; size?: number }) {
  switch (type) {
    case 'gear':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="35" stroke="#0091d0" strokeWidth="2" fill="none" />
          <circle cx="50" cy="50" r="20" stroke="#0091d0" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
          <circle cx="50" cy="50" r="6" fill="#0091d0" />
        </svg>
      );
    case 'gear-large':
      return (
        <svg width={size} height={size} viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="60" stroke="#0091d0" strokeWidth="3" />
          <circle cx="100" cy="100" r="40" stroke="#0091d0" strokeWidth="2" strokeDasharray="8 4" />
          <circle cx="100" cy="100" r="15" fill="#0091d0" opacity="0.15" />
          <circle cx="100" cy="100" r="8" fill="#0091d0" />
          <path d="M100 35V25M100 175V165M35 100H25M175 100H165M55 55L48 48M152 152L145 145M55 145L48 152M152 48L145 55" stroke="#0091d0" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'gear-detail':
      return (
        <svg width={size} height={size} viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="70" stroke="#0091d0" strokeWidth="3" fill="none" />
          <circle cx="100" cy="100" r="50" stroke="#0091d0" strokeWidth="2" fill="none" strokeDasharray="8 4" />
          <circle cx="100" cy="100" r="25" stroke="#0091d0" strokeWidth="2" fill="none" />
          <circle cx="100" cy="100" r="10" fill="#0091d0" />
          <path d="M100 25V15M100 185V175M25 100H15M185 100H175" stroke="#0091d0" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'stator':
      return (
        <svg width={80} height={size} viewBox="0 0 80 100" fill="none">
          <rect x="20" y="10" width="40" height="80" rx="5" stroke="#f287b7" strokeWidth="2" fill="none" />
          <line x1="30" y1="25" x2="50" y2="25" stroke="#f287b7" strokeWidth="1.5" />
          <line x1="30" y1="35" x2="50" y2="35" stroke="#f287b7" strokeWidth="1.5" />
          <circle cx="40" cy="65" r="12" stroke="#f287b7" strokeWidth="2" fill="none" />
        </svg>
      );
    case 'cable':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
          <path d="M20 50 Q50 20 80 50 Q50 80 20 50Z" stroke="#4caf50" strokeWidth="2" fill="none" />
          <line x1="30" y1="50" x2="70" y2="50" stroke="#4caf50" strokeWidth="1.5" />
        </svg>
      );
    case 'cylinder':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
          <rect x="25" y="15" width="50" height="70" rx="8" stroke="#7869af" strokeWidth="2" fill="none" />
          <circle cx="50" cy="50" r="18" stroke="#7869af" strokeWidth="2" fill="none" />
          <circle cx="50" cy="50" r="8" stroke="#7869af" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case 'roller':
      return (
        <svg width={80} height={80} viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="28" stroke="#0091d0" strokeWidth="2" fill="none" />
          <circle cx="40" cy="40" r="12" fill="#0091d0" opacity="0.1" />
        </svg>
      );
    case 'kopling':
      return (
        <svg width={80} height={80} viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="25" stroke="#f287b7" strokeWidth="2" fill="none" />
          <path d="M25 40h30" stroke="#f287b7" strokeWidth="2" />
        </svg>
      );
    case 'kabel-rem':
      return (
        <svg width={80} height={80} viewBox="0 0 80 80" fill="none">
          <line x1="20" y1="20" x2="60" y2="60" stroke="#4caf50" strokeWidth="2" />
          <circle cx="20" cy="20" r="5" fill="#4caf50" opacity="0.2" stroke="#4caf50" strokeWidth="1.5" />
          <circle cx="60" cy="60" r="5" fill="#4caf50" opacity="0.2" stroke="#4caf50" strokeWidth="1.5" />
        </svg>
      );
    case 'kampas':
      return (
        <svg width={80} height={80} viewBox="0 0 80 80" fill="none">
          <rect x="20" y="20" width="40" height="40" rx="6" stroke="#7869af" strokeWidth="2" fill="none" />
          <circle cx="40" cy="40" r="10" stroke="#7869af" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case 'discount':
      return (
        <svg width={size} height={size} viewBox="0 0 180 180" fill="none">
          <circle cx="90" cy="90" r="70" stroke="#f287b7" strokeWidth="3" strokeDasharray="12 6" />
          <text x="90" y="78" textAnchor="middle" fontFamily="'Exo 2',sans-serif" fontWeight="900" fontSize="48" fill="#f287b7">20%</text>
          <text x="90" y="108" textAnchor="middle" fontFamily="'Exo 2',sans-serif" fontWeight="700" fontSize="16" fill="#f287b7" letterSpacing="3">DISCOUNT</text>
        </svg>
      );
    case 'engine':
      return (
        <svg width={size} height={size} viewBox="0 0 180 180" fill="none">
          <rect x="40" y="25" width="100" height="130" rx="12" stroke="#7869af" strokeWidth="3" fill="none" />
          <circle cx="90" cy="90" r="32" stroke="#7869af" strokeWidth="2.5" fill="none" />
          <circle cx="90" cy="90" r="14" stroke="#7869af" strokeWidth="2" fill="none" strokeDasharray="4 3" />
          <circle cx="90" cy="90" r="5" fill="#7869af" />
          <path d="M90 55V45M90 135V125M55 90H45M135 90H125" stroke="#7869af" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="30" stroke="#0091d0" strokeWidth="2" fill="none" />
        </svg>
      );
  }
}
