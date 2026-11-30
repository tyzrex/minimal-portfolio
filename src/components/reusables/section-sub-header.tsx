export default function SectionSubHeader({
  title,
  icon,
  className,
}: {
  title: string;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <>
      <h3 className={`sub-section-title-typography flex items-center ${className ?? ""}`}>
        {icon && <span className="mr-2">{icon}</span>}
        {title}
      </h3>
    </>
  );
}
