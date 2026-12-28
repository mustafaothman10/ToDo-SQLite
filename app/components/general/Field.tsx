
export default function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  error = false,
  errorMessage,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  errorMessage?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`mt-1.5 w-full rounded-lg border px-3 py-2 font-normal text-slate-950 outline-none focus:ring-2 ${error
          ? "border-red-500 focus:border-red-500 focus:ring-red-100"
          : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-100"
          }`}
      />
      {error ? (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-600">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}