import { Mail, Phone } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { Eyebrow } from '@/components/section-heading'
import { contact } from '@/lib/site'

const details = [
  { icon: Mail, label: 'Email', value: contact.email },
  { icon: Phone, label: 'Phone', value: contact.phone },
]

export function ContactSection({ accepting }: { accepting: boolean }) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-tight bg-ivory">
      <div className="shell">
        <div className="border-t-2 border-forest/20 pt-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-16">
            <div className="lg:col-span-6" data-reveal>
              <Eyebrow>{contact.eyebrow}</Eyebrow>
              <h2 id="contact-heading" className="display-2 mt-6 measure-heading text-forest">
                {contact.heading}
              </h2>
              <p className="body-copy mt-7 measure-narrow">{contact.body}</p>
            </div>

            <div className="lg:col-span-4 lg:col-start-9 lg:pt-16" data-reveal data-reveal-delay="1">
              <ul className="divide-y divide-forest/12 border-y border-forest/12">
                {details.map(({ icon: Icon, label, value }) => (
                  <li key={label}>
                    <a
                      href={value.href}
                      className="group flex items-center gap-4 py-4 transition-colors duration-200"
                    >
                      <Icon
                        className="h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                        strokeWidth={1.7}
                      />
                      <span className="min-w-0">
                        <span className="block label-caps text-sage">
                          {label}
                        </span>
                        <span className="mt-1 block break-words text-body text-forest group-hover:text-walnut">
                          {value.label}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-l-2 border-gold pl-5">
                <p className="text-small text-walnut/70">{contact.note}</p>
              </div>
            </div>
          </div>

          {accepting ? null : (
            <div role="status" className="mt-14 max-w-3xl border-l-2 border-walnut/40 pl-5" data-reveal>
              <p className="text-small font-bold text-walnut">{contact.pendingTitle}</p>
              <p className="mt-2 text-small text-walnut/75">{contact.pendingBody}</p>
            </div>
          )}

          <div className="mt-14 lg:max-w-3xl" data-reveal data-reveal-delay="1">
            <ContactForm accepting={accepting} />
          </div>
        </div>
      </div>
    </section>
  )
}
