import { Eyebrow } from '@/components/section-heading'
import { initiative } from '@/lib/initiative'

export function UseOfFunds() {
  return (
    <section id="use-of-funds" aria-labelledby="use-heading" className="section-tight bg-white">
      <div className="shell">
        <div className="grid gap-10 border-t-2 border-forest/20 pt-12 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-4" data-reveal>
            <Eyebrow>Use of funds</Eyebrow>
            <h2 id="use-heading" className="display-2 mt-6 measure-heading text-forest">
              Where the money goes.
            </h2>
            <p className="body-copy mt-7 measure-narrow">{initiative.useOfFundsIntro}</p>
          </div>

          {/* A ledger-style list: each item named on the left, explained on the right. */}
          <dl className="lg:col-span-7 lg:col-start-6" data-reveal data-reveal-delay="1">
            {initiative.useOfFunds.map((item) => (
              <div
                key={item.title}
                className="grid gap-2 border-b border-forest/10 py-6 first:pt-0 last:border-b-0 sm:grid-cols-[10rem_1fr] sm:gap-8"
              >
                <dt className="font-serif heading-4 text-forest">{item.title}</dt>
                <dd className="text-small text-walnut/75 sm:pt-1">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-10 border-t border-forest/10 pt-5 text-caption text-walnut/60">
          {initiative.useOfFundsNote}
        </p>
      </div>
    </section>
  )
}
