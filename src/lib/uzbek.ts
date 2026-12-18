// Script and spelling normalisation for Uzbek, small enough to run per keystroke.
// "Тўлов", "To‘lov", "to'lov" and a scan with mixed alphabets fold to one string.
// `at[i]` keeps the source index of each folded character, so a hit can be
// highlighted in the original text.

const CYRILLIC: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i',
  й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't',
  у: 'u', ф: 'f', х: 'x', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ъ: "'", ы: 'i', ь: '',
  э: 'e', ю: 'yu', я: 'ya', ў: "o'", қ: 'q', ғ: "g'", ҳ: 'h',
}

// Letters that look the same in both alphabets, the usual scanning error.
const LOOKALIKE_TO_LATIN: Record<string, string> = {
  а: 'a', е: 'e', о: 'o', р: 'p', с: 'c', х: 'x', у: 'y', к: 'k', м: 'm', т: 't', в: 'b', н: 'h',
}
const LOOKALIKE_TO_CYRILLIC = Object.fromEntries(
  Object.entries(LOOKALIKE_TO_LATIN).map(([cyrillic, latin]) => [latin, cyrillic]),
)

const APOSTROPHES = /['‘’ʻʼ`´]/
const WORD = /[\p{L}\p{M}'‘’ʻʼ`´]+/gu

export type Folded = { text: string; at: number[] }
export type Range = { start: number; end: number }

const count = (text: string, pattern: RegExp) => text.match(pattern)?.length ?? 0

export function fold(source: string): Folded {
  // toLowerCase is length-preserving for every letter used in Uzbek and Russian.
  const chars = source.toLowerCase().split('')

  for (const word of source.matchAll(WORD)) {
    const cyrillic = count(word[0], /\p{Script=Cyrillic}/gu)
    const latin = count(word[0], /\p{Script=Latin}/gu)
    if (!cyrillic || !latin) continue
    const table = latin >= cyrillic ? LOOKALIKE_TO_LATIN : LOOKALIKE_TO_CYRILLIC
    for (let i = word.index; i < word.index + word[0].length; i++) {
      chars[i] = table[chars[i]] ?? chars[i]
    }
  }

  let text = ''
  const at: number[] = []
  chars.forEach((char, i) => {
    const out = APOSTROPHES.test(char) ? "'" : (CYRILLIC[char] ?? char)
    for (const c of out) {
      text += c
      at.push(i)
    }
  })
  return { text, at }
}

const isLetter = (char: string | undefined) => char !== undefined && /[\p{L}']/u.test(char)

/**
 * People often type without the special letters: "tolov" or "тулов" for "тўлов",
 * "хисоб" for "ҳисоб". This drops the marks and keeps the source positions.
 * `o` is what stands in for oʻ: "o" on a Latin keyboard, "u" on a Cyrillic one.
 */
function loosen({ text, at }: Folded, o: 'o' | 'u'): Folded {
  const out: Folded = { text: '', at: [] }
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "'") continue
    out.text += text[i] === 'o' && text[i + 1] === "'" ? o : text[i] === 'h' ? 'x' : text[i]
    out.at.push(at[i])
  }
  return out
}

function find({ text, at }: Folded, needle: string): Range[] {
  const hits: Range[] = []
  if (!needle) return hits
  for (let i = text.indexOf(needle); i !== -1; i = text.indexOf(needle, i + needle.length)) {
    if (isLetter(text[i - 1])) continue
    let end = i + needle.length
    while (isLetter(text[end])) end++
    hits.push({ start: at[i], end: at[end - 1] + 1 })
  }
  return hits
}

/**
 * Finds words that start with the query, whatever script or apostrophe they use.
 * An exact spelling wins. Only when there is none does it accept missing marks.
 */
export function search(source: string, query: string): Range[] {
  const text = fold(source)
  const needle = fold(query.trim())
  const exact = find(text, needle.text)
  if (exact.length) return exact
  const latin = find(loosen(text, 'o'), loosen(needle, 'o').text)
  return latin.length ? latin : find(loosen(text, 'u'), loosen(needle, 'u').text)
}

/** What an ordinary case-insensitive text search would find. */
export function exactCount(source: string, query: string): number {
  const needle = query.trim().toLowerCase()
  return needle ? source.toLowerCase().split(needle).length - 1 : 0
}
