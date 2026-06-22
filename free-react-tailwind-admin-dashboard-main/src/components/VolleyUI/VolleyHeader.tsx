interface VolleyHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function VolleyHeader({
  title,
  subtitle,
  className = "",
}: VolleyHeaderProps) {
  return (
    <div className={`mb-8 pb-4 border-b-2 border-black ${className}`}>
      <h1 className="text-3xl font-bold text-black">{title}</h1>
      {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
    </div>
  );
}
