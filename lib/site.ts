export const site = {
  name: 'The Late Dr. Anil Kumar Thakur Foundation',
  shortName: 'AKT Foundation',
  tagline: 'In Memory. In Service. For Generations.',
  location: 'Jamshedpur, Jharkhand',
  locationFull: 'Jamshedpur, Jharkhand, India.',
  email: 'akt-foundation@outlook.com',
  phone: '+91 7019844552',
  phoneHref: 'tel:+917019844552',
  description:
    'The Late Dr. Anil Kumar Thakur Foundation is a family-led memorial initiative in Jamshedpur, Jharkhand. Its first initiative is keeping the Thakur Nursing Home running — raising ₹20,000 towards the equipment and upkeep that keep its doors open.',
  disclaimer:
    'This is an independently coordinated charitable initiative in memory of Late Dr. Anil Kumar Thakur. It is not a registered trust, society, NGO or tax-exempt organisation, and no tax deduction is offered. Financial arrangements are supervised by an adult family member.',
} as const

export type NavItem = { label: string; href: string }

export const navItems: NavItem[] = [
  { label: 'In His Memory', href: '/#memory' },
  { label: 'The Initiative', href: '/#campaign' },
  { label: 'What It Funds', href: '/#use-of-funds' },
  { label: 'Transparency', href: '/#transparency' },
  { label: 'Contact', href: '/#contact' },
]

export const hero = {
  eyebrow: 'In Memory. In Service. For Generations.',
  headline: 'The Late Dr. Anil Kumar Thakur Foundation',
  body: 'His nursing home still stands in Jamshedpur, and it needs help to stay open. Our first initiative raises ₹20,000 for the equipment and upkeep that keep the Thakur Nursing Home treating patients.',
  primaryCta: { label: 'How You Can Help', href: '/#contact' },
  secondaryCta: { label: 'Read the Ledger', href: '/#transparency' },
  image: '/images/hero-jamshedpur.jpg',
  imageAlt:
    'Evening light over the gardens, water channels and tree-lined avenues of Jubilee Park in Jamshedpur',
} as const

export const memory = {
  eyebrow: 'In his memory',
  heading: 'Why this is being done in his name.',
  paragraphs: [
    'This initiative is undertaken in memory of Dr. Anil Kumar Thakur, who practised medicine in Jamshedpur and devoted much of his professional life to treating patients, including many who could not afford medical care.',
    'The Thakur Nursing Home carries his work forward. It is the place where he saw patients day after day, and it still serves the same families and neighbourhoods he spent his life caring for. But it is a small home, run on small margins, and the machines it depends on are quietly wearing out.',
    'Today, without support, the nursing home will have to close its doors. Keeping it running — its equipment working, its lights on, its doors open — is the most direct way we know to continue what he spent his life doing: being there for the people who needed him.',
  ],
  signOff: '— The family of Dr. Anil Kumar Thakur',
} as const

export const contact = {
  eyebrow: 'Contact',
  heading: 'A question, a contribution, a memory.',
  body: 'If you knew Dr. Thakur, were treated at the nursing home, or would like to help keep it running, we would genuinely like to hear from you.',
  email: { label: 'akt-foundation@outlook.com', href: 'mailto:akt-foundation@outlook.com' },
  phone: { label: '+91 7019844552', href: 'tel:+917019844552' },
  note: 'No payment is collected through this website.',
  pendingTitle: 'This form is not yet accepting submissions.',
  pendingBody:
    'Online enquiries will open once delivery is configured. In the meantime, please write to akt-foundation@outlook.com or call +91 7019844552. Nothing typed here is stored or transmitted.',
} as const

export const photographyCredits = [
  {
    title: 'Jubilee Park, Jamshedpur',
    author: 'Shadab Ali',
    licence: 'CC BY-SA 4.0',
    href: 'https://commons.wikimedia.org/wiki/File:A_green_oasis_in_city_of_steel_Jamshedpur_01.jpg',
  },
] as const
