// Las fechas del frontmatter pueden llegar como texto ('2026-12-20') o como Date (YAML sin comillas,
// p. ej. desde el panel /admin/). Siempre devolvemos 'AAAA-MM-DD'.
export const isoDate = (v: string | Date | undefined) =>
  v === undefined ? undefined : (v instanceof Date ? v.toISOString() : String(v)).slice(0, 10);
