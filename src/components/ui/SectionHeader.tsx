export default function SectionHeader({
  label,
  title,
  subtitle,
  center = false,
  labelClassName = '',
}: {
  label: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  labelClassName?: string;
}) {
  return (
    <div className={center ? 'text-center max-w-[560px] mx-auto' : ''}>
      <div className={`section-label ${labelClassName}`}>{label}</div>
      <h2 className="section-title" dangerouslySetInnerHTML={{ __html: title }} />
      {subtitle && (
        <p className={`section-subtitle ${center ? 'mx-auto' : ''}`}>{subtitle}</p>
      )}
    </div>
  );
}
