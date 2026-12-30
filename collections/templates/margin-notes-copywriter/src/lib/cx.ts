/** Joins truthy class names; keeps conditional Tailwind lists readable in JSX. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}