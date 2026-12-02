/**
 * The foundation's one active initiative.
 *
 * Public financial figures are never written here. Targets and intentions are
 * stated; everything numeric that could change is derived from
 * `data/first-initiative/ledger.json` by `lib/initiative-ledger.ts`.
 */

export const initiative = {
  eyebrow: 'First initiative',
  headline: 'Keeping the Thakur Nursing Home Running.',
  targetAmount: 20000,
  location: 'Jamshedpur, Jharkhand, India',

  intro: [
    'The foundation’s first initiative is to raise ₹20,000 to keep the Thakur Nursing Home in Jamshedpur open — the small nursing home where Dr. Thakur practised, and which now risks having to shut its doors.',
    'A small nursing home lives on small margins. The equipment it depends on every day is ageing, and repairs, servicing and spare parts have become costs the home can no longer absorb on its own. There is no dramatic crisis — only the quiet arithmetic of a clinic whose machines are older than its income can carry. Without help, closing becomes a matter of when, not whether.',
    'The fund exists to change that arithmetic: to repair what can be repaired, replace what cannot, and buy the nursing home time to keep treating patients. Contributions are arranged directly with the family member coordinating the initiative — there is no payment gateway or donation button on this website — and every contribution is verified and published in the ledger before it is counted towards the target.',
  ],

  processHeading: 'How it works',
  processTitle: 'From a contribution to a working machine.',
  process: [
    {
      title: 'A contribution is made',
      body: 'Money reaches the family member coordinating the initiative directly. Nothing is collected through this website.',
    },
    {
      title: 'It is verified',
      body: 'The amount is matched to a bank or UPI record before it is counted towards the target.',
    },
    {
      title: 'The need is confirmed',
      body: 'The nursing home confirms what is needed — a repair, a service, a replacement part — and the cost is checked against an invoice or quotation.',
    },
    {
      title: 'Paid, then published',
      body: 'The provider is paid, and both the contribution and the expenditure are entered in the public ledger.',
    },
  ],

  useOfFundsIntro:
    'Every rupee of this first initiative goes towards the equipment and upkeep that keep the nursing home open and treating patients.',
  useOfFunds: [
    {
      title: 'Repairs and servicing',
      body: 'Bringing failing equipment back into working order, and keeping working equipment safe.',
    },
    {
      title: 'Spare parts',
      body: 'The parts that wear out with use — usually a fraction of the cost of a new machine.',
    },
    {
      title: 'Replacement equipment',
      body: 'Where a machine cannot economically be repaired, a replacement the home could not otherwise afford.',
    },
    {
      title: 'Technician visits',
      body: 'Call-out fees and servicing contracts for the machines a nursing home cannot function without.',
    },
  ],
  useOfFundsNote:
    'Where possible, payments go directly to the supplier, engineer or provider rather than in cash. Nothing is released without verification.',

  transparencyIntro:
    'Every figure for this first initiative comes from verified entries. Nothing is counted towards the total until a contribution has been received and confirmed.',

  ledgerRules: [
    'Only verified contributions and expenditure appear — each entry is matched to a statement or receipt before publication.',
    'Donors who chose to be anonymous are recorded simply as “Anonymous”, and a donor is named only if they have asked to be. No UPI details, bank information, telephone numbers or transaction identifiers are published.',
    'The running balance is calculated from the entries above it, so the table reconciles to the totals.',
  ],

  homeIntro: 'The fund exists for one place: the Thakur Nursing Home in Jamshedpur.',
  homePoints: [
    {
      title: 'The machines are ageing',
      body: 'The equipment a small nursing home leans on every day is older than the margins that would replace it.',
    },
    {
      title: 'The patients are local',
      body: 'For many who are treated there, it is the nearest place to be seen. If it closes, the nearest care moves further away, and costs more.',
    },
    {
      title: 'A closure is permanent',
      body: 'A nursing home that shuts down rarely reopens. Its equipment scatters, its staff move on, and a neighbourhood loses a place of care.',
    },
  ],

  homePrivacy:
    'The nursing home is named because the initiative exists for it. Patients are not: no patient record, identity or photograph will appear on this website, and the ledger publishes equipment costs only, verified against invoices.',

  legalHeading: 'What this initiative is — and is not.',
  legalIntro:
    'An independently coordinated initiative in memory of Late Dr. Anil Kumar Thakur.',
  legalStatements: [
    'It is not a registered trust, society, company, NGO or tax-exempt fundraising organisation, and none of those statuses is claimed.',
    'No tax deduction is promised, and no donation receipt is issued.',
    'No payment integration, UPI QR code or donation button is provided on this website.',
    'Financial arrangements are supervised by the responsible adult family member coordinating the initiative.',
  ],

  finalCta: {
    heading: 'HELP KEEP THE THAKUR NURSING HOME RUNNING.',
    body: 'The first initiative is to raise ₹20,000 towards the machines and maintenance that keep it open. Every verified contribution is a little more time for a small nursing home that is still doing its work.',
    primary: { label: 'Enquire About Contributing', href: '/#contact' },
  },
} as const

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

/** Formats a whole-rupee amount for display, e.g. 20000 → "₹20,000". */
export function formatINR(amount: number): string {
  return inr.format(Math.round(amount))
}

/** Formats an ISO date (YYYY-MM-DD) for display, without timezone drift. */
export function formatLedgerDate(value: string): string {
  const date = new Date(`${value}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}
