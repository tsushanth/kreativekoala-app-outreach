// Reading a whole list. A database response stops at 1,000 rows without saying so, so a plain select on a longer opt-out list silently
// loses entries. This pages by a unique key until a page comes back empty; any failed page throws, so nothing is drafted from part of a list.

const PAGE = 1000;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Query = any;

/** Every row of `table` that `filter` keeps. `key` must be a unique, non-null text column and part of `columns`. */
export async function readAll<T>(db: { from(table: string): Query }, table: string, columns: string, key: string, filter: (q: Query) => Query = (q) => q): Promise<T[]> {
  const rows: T[] = [];
  let after: string | null = null;
  for (;;) {
    let q = filter(db.from(table).select(columns));
    if (after !== null) q = q.gt(key, after);
    const { data, error } = await q.order(key, { ascending: true }).limit(PAGE);
    if (error || !Array.isArray(data)) throw new Error(`could not read the whole list ${table}: ${error?.message ?? 'no rows returned'}`);
    if (data.length === 0) return rows;
    rows.push(...(data as T[]));
    const last: unknown = (data[data.length - 1] as Record<string, unknown>)[key];
    if (typeof last !== 'string' || last === after) throw new Error(`could not read the whole list ${table}: cannot page by ${key}`);
    after = last;
  }
}
