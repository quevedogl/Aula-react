interface InputProps {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function Input({ placeholder, value, onChange }: InputProps) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg
      focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}