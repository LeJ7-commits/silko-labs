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
    role: 'Finance and fraud lead',
    bio: 'Led finance analytics at Agoda and a fraud team at Gojek.',
    figures: [['8+', 'years in finance and fraud'], ['2', 'teams led']],
    proof: null,
    logos: [AGODA, GOJEK],
    face: [24.5, 27.8],
  },
  {
    name: 'Jay Le',
    email: 'jiayangle@gmail.com',
    role: 'Data engineer at Viaplay',
    bio: 'Builds data platforms and AI agents. Ran the data for six markets at Boston Scientific. AWS and Databricks certified.',
    // From the profile page below: the first two at Boston Scientific, the third at Viaplay.
    figures: [['97%', 'fewer critical data errors, Boston Scientific'], ['~90%', 'faster reports, Boston Scientific'], ['94%', 'faster daily query, Viaplay']],
    proof: 'https://lej7-commits.github.io/profile/',
    logos: [VIAPLAY, BOSTON],
    face: [48.1, 39.2],
  },
  {
    name: 'Kamila Askarova',
    email: 'askarova.kamilaa@gmail.com',
    role: 'Senior credit risk analyst at Uzum',
    bio: 'Tests credit rules at Uzum, Uzbekistan’s first tech unicorn. Before that: payments at Click, reporting at Hayot Bank and customer data at Beeline.',
    figures: [['22', 'credit risk analyses in 5 months, Uzum'], ['$8B+', 'payments a year at Click'], ['O‘zbek', 'native speaker, also Russian']],
    proof: null,
    logos: [UZUM, CLICK, BEELINE],
    face: [75.3, 44.4],
  },
] as const

/** Languages the founders read and write, each in its own script. */
export const LANGUAGES = [
  ['uz', 'O‘zbekcha'],
  ['ru', 'Русский'],
  ['en', 'English'],
  ['fr', 'Français'],
  ['sv', 'Svenska'],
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
