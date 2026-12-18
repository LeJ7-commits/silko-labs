// One place to change when silkolabs.com mailboxes exist.
export const FOUNDERS = [
  {
    name: 'Kamila Askarova',
    email: 'askarova.kamilaa@gmail.com',
    bio: 'Native in Uzbek and Russian. Analysed datasets of more than 20 million users at Click and Beeline.',
  },
  {
    name: 'Jay Le',
    email: 'jiayangle@gmail.com',
    bio: 'Data engineer at Viaplay Group. Ran data infrastructure for six markets at Boston Scientific.',
  },
  {
    name: 'Azis Maarij Jamil',
    email: 'maarijamil@gmail.com',
    bio: 'Eight years in finance and fraud analytics. Led Finance Analytics at Agoda and a fraud team at Gojek.',
  },
] as const

const SUBJECT = 'Pilot with Silko Labs'
const BODY = `Our organisation:

The documents or data involved:

The problem we would like to fix first:
`

export const PILOT_MAILTO = `mailto:${FOUNDERS.map((f) => f.email).join(',')}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`
