import Icon from './icons';

// Menu shown after an instrument is chosen: its modes as tiles, grouped by what they are for.
// groups: [{ title, items: [{ id, label }] }]
export default function ModePicker({ icon, title, groups, onPick }) {
  return (
    <section className="mx-auto max-w-3xl py-4 md:py-10">
      <div className="mb-6 flex items-center justify-center gap-3">
        <span className="start-icon grid h-11 w-11 place-items-center rounded-xl"><Icon name={icon} className="h-6 w-6" /></span>
        <h1 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">{title}</h1>
      </div>
      <div className="space-y-6">
        {groups.map((group) => (
          <div key={group.title}>
            {groups.length > 1 && (
              <h2 className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">{group.title}</h2>
            )}
            <div className="grid gap-2.5 sm:grid-cols-2">
              {group.items.map((item) => (
                <button key={item.id} type="button" onClick={() => onPick(item.id)}
                  className="start-tile glass px-5 py-4 text-left text-base font-semibold text-white">
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
