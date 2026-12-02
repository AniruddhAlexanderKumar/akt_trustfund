import { Eyebrow } from '@/components/section-heading'
import { initiative } from '@/lib/initiative'

export function Beneficiary() {
  return (
    <section id="beneficiary" aria-labelledby="beneficiary-heading" className="section bg-ivory">
      <div className="shell">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <Eyebrow className="justify-center">The nursing home</Eyebrow>
          <h2
            id="beneficiary-heading"
            className="display-2 mx-auto mt-6 measure-heading text-forest"
          >
            One small home. Everything it takes to keep it open.
          </h2>
          <p className="body-copy mx-auto mt-7 max-w-xl">{initiative.homeIntro}</p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-x-12 gap-y-10 sm:grid-cols-3">
          {initiative.homePoints.map((point, index) => (
            <article
              key={point.title}
              data-reveal
              data-reveal-delay={Math.min(index, 3)}
              className="border-t border-forest/20 pt-6 text-left"
            >
              <span className="font-serif text-body text-gold tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-serif heading-4 text-forest">{point.title}</h3>
              <p className="mt-3 text-small text-walnut/75">{point.body}</p>
            </article>
          ))}
        </div>

        <div
          className="mx-auto mt-16 max-w-2xl border-t border-forest/20 pt-6 text-center"
          data-reveal
        >
          <h3 className="label-caps text-sage">Names and privacy</h3>
          <p className="mt-3 text-small text-walnut/80">{initiative.homePrivacy}</p>
        </div>
      </div>
    </section>
  )
}
