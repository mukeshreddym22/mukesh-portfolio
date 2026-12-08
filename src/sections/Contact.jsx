import { Github, Linkedin, Mail, MapPin } from 'lucide-react'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { profile } from '../data/profile'

function Contact() {
  const links = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
    { label: 'GitHub', value: profile.github, href: profile.github, icon: Github },
    { label: 'LinkedIn', value: profile.linkedin, href: profile.linkedin, icon: Linkedin },
  ].filter((link) => link.value)

  return (
    <section id="contact" className="section-space">
      <div className="section-shell">
        <SectionHeading label="Contact" title="Get in touch." description={profile.contactIntro} />

        <div className="mt-10 max-w-2xl">
          <Reveal className="surface-card p-6 sm:p-8">
            <h3 className="font-display text-xl text-ink">Professional links</h3>
            <ul className="mt-5 space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.label === 'Email' ? undefined : '_blank'}
                    rel={link.label === 'Email' ? undefined : 'noreferrer noopener'}
                    className="flex items-center justify-between rounded-xl border border-line px-4 py-3 hover:bg-soft"
                  >
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                      <link.icon className="h-4 w-4" strokeWidth={1.8} />
                      {link.label}
                    </span>
                    <span className="max-w-[55%] truncate text-sm text-muted">{link.value}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 inline-flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4" strokeWidth={1.8} />
              {profile.location}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Contact
