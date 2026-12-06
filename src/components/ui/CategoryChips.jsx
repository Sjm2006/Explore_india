import { CATEGORIES } from '../../data/categories';

export default function CategoryChips({ value, onChange, label = 'Filter by category', allLabel = 'All' }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      <button type="button" className="chip" aria-pressed={!value} onClick={() => onChange('')}>{allLabel}</button>
      {CATEGORIES.map(({ id, short, icon: Icon }) => (
        <button key={id} type="button" className="chip" aria-pressed={value === id} onClick={() => onChange(value === id ? '' : id)}>
          <Icon size={14} aria-hidden="true" />{short}
        </button>
      ))}
    </div>
  );
}
