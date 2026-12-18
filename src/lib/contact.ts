// One place to change when silkolabs.com mailboxes exist.
// `face` is the centre of each face in founders.webp, in percent.
export const FOUNDERS = [
  { name: 'Azis Maarij Jamil', email: 'maarijamil@gmail.com', bio: 'Eight years in finance and fraud analytics. Worked at Agoda and Gojek.', face: [24.5, 27.8] },
  { name: 'Jay Le', email: 'jiayangle@gmail.com', bio: 'Data engineer at Viaplay Group. Worked at Boston Scientific.', face: [48.1, 39.2] },
  { name: 'Kamila Askarova', email: 'askarova.kamilaa@gmail.com', bio: 'Speaks Uzbek and Russian. Analysed data at Click and Beeline.', face: [75.3, 44.4] },
] as const

const SUBJECT = 'Pilot with Silko Labs'
const BODY = `Our organisation:

Our documents or data:

The problem:
`

export const PILOT_MAILTO = `mailto:${FOUNDERS.map((f) => f.email).join(',')}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`
