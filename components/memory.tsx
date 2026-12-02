import Image from 'next/image'
import { Eyebrow } from '@/components/section-heading'
import { memory } from '@/lib/site'

/** A short, quiet introduction to the person the initiative is named for. */
export function Memory() {
  const [first, ...rest] = memory.paragraphs

  return (
    <section id="memory" aria-labelledby="memory-heading" className="section bg-ivory">
      <div className="shell">
        {/* The memorial lede opens the section; the heading follows beneath. */}
        <div data-reveal>
          <Eyebrow>{memory.eyebrow}</Eyebrow>
          <p className="drop-cap mt-10 font-serif heading-3 text-walnut">{first}</p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-4" data-reveal>
            <h2 id="memory-heading" className="display-2 measure-heading text-forest">
              {memory.heading}
            </h2>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-reveal data-reveal-delay="1">
            <div className="measure space-y-5">
              {rest.map((paragraph) => (
                <p key={paragraph} className="body-copy">
                  {paragraph}
                </p>
              ))}
            </div>
            <p className="mt-10 font-serif heading-4 italic text-walnut">
              {memory.signOff}
            </p>
            <div className="mt-12 w-40">
              <Image
                src="/images/akt-foundation-logo.png"
                alt="The Late Dr. Anil Kumar Thakur Foundation"
                width={1000}
                height={603}
                sizes="10rem"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
