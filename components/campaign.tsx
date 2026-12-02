import { Eyebrow } from '@/components/section-heading'
import { initiative } from '@/lib/initiative'

export function Campaign() {
  return (
    <section id="campaign" aria-labelledby="campaign-heading" className="section bg-white">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-6" data-reveal>
            <Eyebrow>{initiative.eyebrow}</Eyebrow>
            <h2 id="campaign-heading" className="display-2 mt-6 measure-heading text-forest">
              {initiative.headline}
            </h2>
          </div>
          <div
            className="measure space-y-5 lg:col-span-5 lg:col-start-8 lg:pt-16"
            data-reveal
            data-reveal-delay="1"
          >
            {initiative.intro.map((paragraph) => (
              <p key={paragraph} className="body-copy">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* How the money moves from a contributor to the nursing home */}
        <div className="mt-20 border-t-2 border-forest/20 pt-10" data-reveal>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-16 lg:grid-cols-12">
            <p className="label-caps text-sage lg:col-span-3">
              {initiative.processHeading}
            </p>
            <h3 className="measure-heading heading-3 text-forest lg:col-span-5 lg:col-start-8">
              {initiative.processTitle}
            </h3>
          </div>

          <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {initiative.process.map((step, index) => (
              <li key={step.title} className="border-t border-forest/15 pt-5">
                <span className="label-caps text-gold tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h4 className="mt-3 font-serif heading-4 text-forest">{step.title}</h4>
                <p className="mt-2 text-small text-walnut/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
