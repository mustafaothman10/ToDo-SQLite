

export default function Summary({ title, count, items }: { title: string; count: number; items: string[] }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-slate-950">{title}</h2>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
          {count}
        </span>
      </div>
      {items.length ? (
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          {items.slice(-3).reverse().map((item, index) => (
            <li key={`${item}-${index}`} className="truncate border-t border-slate-100 pt-2">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-slate-400">Nothing added yet</p>
      )}
    </section>
  );
}