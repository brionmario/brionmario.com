const WORDS = [
  "Zero",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
  "Twenty",
]

/** Spells out small counts, so a sentence can open with one. */
export function countWord(count: number): string {
  return WORDS[count] ?? String(count)
}

const COUNTRIES: Record<string, string> = {
  IN: "India",
  LK: "Sri Lanka",
}

/** "Delhi, IN" -> "Delhi, India". Anything else passes through. */
export function fullLocation(location: string): string {
  return location.replace(/, ([A-Z]{2})$/, (match, code: string) =>
    COUNTRIES[code] ? `, ${COUNTRIES[code]}` : match
  )
}

/** "Delhi, IN" -> "Delhi". */
export function cityOf(location: string): string {
  return location.split(",")[0] ?? location
}

/**
 * Post titles come from Medium front matter, where inline code keeps its
 * backticks and one title opens on an emoji. Neither belongs in a heading.
 */
export function plainTitle(title: string): string {
  return title.replace(/`/g, "").replace(/^[^\p{L}\p{N}]+/u, "")
}

/** Dates are stored in UTC and must read the same wherever the build runs. */
export function formatDate(
  value: string,
  options: Intl.DateTimeFormatOptions
): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ""
  return new Intl.DateTimeFormat("en-US", {
    ...options,
    timeZone: "UTC",
  }).format(date)
}
