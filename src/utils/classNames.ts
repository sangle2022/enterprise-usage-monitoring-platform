export function mergeClassNames(
  ...values: Array<string | undefined | false>
): string {
  return values.filter(Boolean).join(' ')
}
