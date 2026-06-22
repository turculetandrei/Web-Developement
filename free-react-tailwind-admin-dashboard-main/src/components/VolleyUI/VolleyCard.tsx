interface VolleyCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function VolleyCard({
  children,
  className = "",
}: VolleyCardProps) {
  return (
    <div className={`border-2 border-black bg-white p-4 ${className}`}>
      {children}
    </div>
  );
}
