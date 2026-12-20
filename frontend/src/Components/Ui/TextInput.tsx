interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const TextInput = ({
  label,
  error,
  type = "text",
  className = "",
  ...props
}: TextInputProps) => {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium text-gray-400">{label}</label>
      )}

      <input
        type={type}
        className={`rounded-md border px-3 py-2 text-sm max-w-md outline-none focus:ring-2 ${
          error
            ? "border-red-500 focus:ring-red-200"
            : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"
        } ${className}`}
        {...props}
      />

      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
};

export default TextInput;
