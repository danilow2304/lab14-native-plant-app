const GROUPS = [
  { key: 'sunlight', label: 'Sunlight', options: ['Full Sun', 'Part Shade', 'Full Shade'] },
  { key: 'soil', label: 'Soil', options: ['Clay', 'Sandy', 'Loam', 'Well-drained'] },
  { key: 'water', label: 'Water needs', options: ['Low', 'Medium', 'High'] },
  { key: 'bloomSeason', label: 'Bloom season', options: ['Spring', 'Summer', 'Fall', 'None'] },
];

export default function Filters({ filters, onToggle, onClear }) {
  const active = Object.values(filters).flat().length;
  return (
    <aside className="filters">
      <div className="filters-head">
        <h2>Filters</h2>
        {active > 0 && (
          <button className="link" onClick={onClear}>Clear all ({active})</button>
        )}
      </div>
      {GROUPS.map((g) => (
        <fieldset key={g.key}>
          <legend>{g.label}</legend>
          {g.options.map((opt) => (
            <label key={opt}>
              <input
                type="checkbox"
                checked={filters[g.key].includes(opt)}
                onChange={() => onToggle(g.key, opt)}
              />
              {opt}
            </label>
          ))}
        </fieldset>
      ))}
    </aside>
  );
}
