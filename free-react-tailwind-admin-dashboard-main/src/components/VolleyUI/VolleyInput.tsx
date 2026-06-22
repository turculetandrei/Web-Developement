interface VolleyInputProps {
  label?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyPress?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
}

export default function VolleyInput({
  label,
  type = "text",
  placeholder = "",
  value,
  onChange,
  onKeyPress,
  className = "",
}: VolleyInputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-black font-semibold text-sm">{label}</label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onKeyPress={onKeyPress}
        className={`border-2 border-black px-4 py-2 bg-white text-black placeholder-gray-500 focus:outline-none ${className}`}
      />
    </div>
  );
}
