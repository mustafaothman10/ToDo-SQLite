export default function TextArea({
    label,
    name,
    value,
    onChange,
    error = false,
    errorMessage,
}: {
    label: string;
    name: string;
    value: string;
    onChange: (value: string) => void;
    error?: boolean;
    errorMessage?: string;
}) {
    return (
        <div>
            <label htmlFor={name} className="block text-sm font-medium text-slate-700">
                {label}
            </label>
            <textarea
                id={name}
                name={name}
                rows={3}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                aria-invalid={error}
                aria-describedby={error ? `${name}-error` : undefined}
                className={`mt-1.5 w-full resize-y rounded-lg border px-3 py-2 font-normal text-slate-950 outline-none focus:ring-2 ${error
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
