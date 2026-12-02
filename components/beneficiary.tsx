import { Eyebrow } from '@/components/section-heading'
import { initiative } from '@/lib/initiative'

export function Beneficiary() {
  return (
    <section id="beneficiary" aria-labelledby="beneficiary-heading" className="section bg-ivory">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <Eyebrow>The nursing home</Eyebrow>
            <h2 id="beneficiary-heading" className="display-2 mt-6 measure-heading text-forest">
              One small home. Everything it takes to keep it open.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-14" data-reveal data-reveal-delay="1">
            <p className="body-copy measure-narrow">{initiative.homeIntro}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {initiative.homePoints.map((point, index) => (
            <article
              key={point.title}
              data-reveal
              data-reveal-delay={Math.min(index, 3)}
              className="border-t border-forest/20 pt-6"
            >
              <span className="font-serif text-body text-gold tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-serif heading-4 text-forest">
                {point.title}
              </h3>
              <p className="mt-3 text-small text-walnut/75">{point.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 border-t border-forest/20 pt-6" data-reveal>
          <h3 className="label-caps text-sage">Names and privacy</h3>
          <p className="mt-3 measure text-small text-walnut/80">
            {initiative.homePrivacy}
          </p>
        </div>
      </div>
    </section>
  )
}
