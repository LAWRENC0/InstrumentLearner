import Icon from './icons';

// Menu shown after an instrument (or Theory) is chosen: one tile per mode (or per theory file).
// items: [{ id, label, note? }]
export default function ModePicker({ icon, title, items, onPick }) {
  return (
    <section className="mx-auto max-w-3xl py-4 md:py-10">
      <div className="mb-6 flex items-center justify-center gap-3">
        <span className="start-icon grid h-11 w-11 place-items-center rounded-xl"><Icon name={icon} className="h-6 w-6" /></span>
        <h1 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">{title}</h1>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {items.map((item) => (
          <button key={item.id} type="button" onClick={() => onPick(item.id)}
            className="start-tile glass flex items-center justify-between gap-3 px-5 py-4 text-left">
            <span className="text-base font-semibold text-white">{item.label}</span>
            {item.note && <span className="shrink-0 text-xs text-slate-400">{item.note}</span>}
          </button>
        ))}
      </div>
    </section>
  );
}
