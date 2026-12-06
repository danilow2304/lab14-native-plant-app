// Builds the query string from the current filters and fetches one page of plants.
export async function fetchPlants({ q, filters, sort, page, limit, ids }, signal) {
  const params = new URLSearchParams({ sort, page, limit });
  if (q) params.set('q', q);
  Object.entries(filters).forEach(([key, values]) => {
    if (values.length) params.set(key, values.join(','));
  });
  if (ids) params.set('ids', ids.join(','));

  let res;
  try {
    res = await fetch(`/api/plants?${params}`, { signal });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new Error('Cannot reach the server. Is the API running?');
  }
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.json();
}
