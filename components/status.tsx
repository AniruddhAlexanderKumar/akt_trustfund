import { Eyebrow } from '@/components/section-heading'
import { initiative } from '@/lib/initiative'

export function Status() {
  return (
    <section id="status" aria-labelledby="status-heading" className="section-tight bg-ivory">
      <div className="shell">
        <div className="grid gap-8 border-t-2 border-forest/20 pt-10 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-4" data-reveal>
            <Eyebrow>Status and accuracy</Eyebrow>
            {/* Deliberately quiet: this is the small print of the page. */}
            <h2 id="status-heading" className="mt-5 heading-3 text-forest">
              {initiative.legalHeading}
            </h2>
            <p className="mt-4 text-small text-walnut/75">{initiative.legalIntro}</p>
          </div>

          <ul
            className="border-t border-walnut/25 lg:col-span-7 lg:col-start-6"
            data-reveal
            data-reveal-delay="1"
          >
            {initiative.legalStatements.map((statement) => (
              <li
                key={statement}
                className="border-b border-walnut/15 py-4 text-small text-walnut/85"
              >
                {statement}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
