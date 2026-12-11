// Building blocks for settings panels (the Controls sheets) and small in-exercise pickers.

// A list of setting rows separated by thin lines.
export function SettingsList({ children }) {
  return <div className="divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">{children}</div>;
}

// On/off setting: label on the left, a switch on the right. The whole row is the button.
export function SettingToggle({ label, hint, checked, onChange }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.04]">
      <span>
        <span className="block text-sm font-semibold text-slate-100">{label}</span>
        {hint && <span className="mt-0.5 block text-xs text-slate-400">{hint}</span>}
      </span>
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-[var(--accent)]' : 'bg-white/15'}`} aria-hidden="true">
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-[1.375rem]' : 'translate-x-0.5'}`} />
      </span>
    </button>
  );
}

// Row with a label above a segmented control.
export function SettingChoice({ label, options, value, onChange }) {
  return (
    <div className="px-4 py-3.5">
      <p className="mb-2 text-sm font-semibold text-slate-100">{label}</p>
      <Segmented options={options} value={value} onChange={onChange} label={label} />
    </div>
  );
}

// Segmented control. options: [{ value, label }] or plain strings.
export function Segmented({ options, value, onChange, label, size = 'md' }) {
  const items = options.map((item) => (typeof item === 'string' ? { value: item, label: item } : item));
  const pad = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-3 py-2 text-sm';
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-white/10 bg-slate-950/50 p-1">
      {items.map((item) => {
        const on = item.value === value;
        return (
          <button key={String(item.value)} type="button" role="radio" aria-checked={on} onClick={() => onChange(item.value)}
            className={`flex-1 whitespace-nowrap rounded-lg font-semibold transition-colors ${pad} ${on
              ? 'bg-[color-mix(in_srgb,var(--accent)_24%,transparent)] text-white ring-1 ring-[color-mix(in_srgb,var(--accent)_70%,transparent)]'
              : 'text-slate-400 hover:text-slate-100'}`}>
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

// Compact on/off pill for toolbars: a label with a small switch.
export function MiniSwitch({ label, checked, onChange }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)}
      className="glass-btn flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-100">
      {label}
      <span className={`relative h-4 w-7 shrink-0 rounded-full transition-colors ${checked ? 'bg-[var(--accent)]' : 'bg-white/15'}`} aria-hidden="true">
        <span className={`absolute left-0.5 top-0.5 h-3 w-3 rounded-full bg-white transition-transform ${checked ? 'translate-x-3' : 'translate-x-0'}`} />
      </span>
    </button>
  );
}
