/** Employers of the founders. Width and height are the size on screen. */
const logo = (name: string, file: string, width: number, height: number) => ({ name, file, width, height })
const UZUM = logo('Uzum', 'uzum.svg', 152, 44)
const CLICK = logo('Click', 'click.webp', 119, 48)
const BEELINE = logo('Beeline', 'beeline.webp', 106, 60)
const VIAPLAY = logo('Viaplay', 'viaplay.webp', 164, 40)
const BOSTON = logo('Boston Scientific', 'boston-scientific.webp', 153, 52)
const AGODA = logo('Agoda', 'agoda.webp', 114, 58)
const GOJEK = logo('Gojek', 'gojek.webp', 161, 42)

export const LOGOS = [UZUM, AGODA, VIAPLAY, CLICK, GOJEK, BOSTON, BEELINE]

// One place to change when silkolabs.com mailboxes exist.
// `face` is the centre of each face in founders.webp, in percent.
export const FOUNDERS = [
  {
    name: 'Azis Maarij Jamil',
    email: 'maarijamil@gmail.com',
    role: 'Finance and fraud, 8+ years',
    bio: 'Led finance analytics at Agoda and a fraud team at Gojek.',
    logos: [AGODA, GOJEK],
    face: [24.5, 27.8],
  },
  {
    name: 'Jay Le',
    email: 'jiayangle@gmail.com',
    role: 'Data engineer at Viaplay',
    bio: 'Ran data infrastructure for six markets at Boston Scientific.',
    logos: [VIAPLAY, BOSTON],
    face: [48.1, 39.2],
  },
  {
    name: 'Kamila Askarova',
    email: 'askarova.kamilaa@gmail.com',
    role: 'Senior credit risk analyst at Uzum',
    bio: 'Analysed payments at Click, an app with 20M+ users. Native in Uzbek and Russian.',
    logos: [UZUM, CLICK, BEELINE],
    face: [75.3, 44.4],
  },
] as const

/** Languages the founders read and write, each in its own script. */
export const LANGUAGES = [
  ['uz', 'O‘zbekcha'],
  ['ru', 'Русский'],
  ['en', 'English'],
  ['ms', 'Bahasa Melayu'],
  ['id', 'Bahasa Indonesia'],
  ['zh-Hans', '中文'],
  ['yue-Hant', '粵語'],
] as const

/** An email to all three founders. The subject names the pilot when there is one. */
export function pilotMail(pilot?: string) {
  const subject = pilot ? `${pilot}: pilot with Silko Labs` : 'Pilot with Silko Labs'
  const body = 'Our organisation:\n\nOur documents or data:\n\nThe problem:\n'
  return `mailto:${FOUNDERS.map((f) => f.email).join(',')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
