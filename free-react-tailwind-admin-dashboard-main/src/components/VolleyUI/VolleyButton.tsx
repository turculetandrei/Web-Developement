interface VolleyButtonProps {
  label: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function VolleyButton({
  label,
  onClick,
  className = "",
  type = "button",
  disabled = false,
}: VolleyButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`bg-black text-white px-6 py-2 font-semibold border-2 border-black hover:bg-gray-900 transition disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {label}
    </button>
  );
}
