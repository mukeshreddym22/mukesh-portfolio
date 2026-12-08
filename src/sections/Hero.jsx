import { motion } from 'framer-motion'
import { ArrowRight, BriefcaseBusiness, Download, Mail, MapPin, UserRound } from 'lucide-react'
import ButtonLink from '../components/ui/ButtonLink'
import { profile } from '../data/profile'

function Hero() {
  return (
    <section id="home" className="section-space pb-12 sm:pb-16">
      <div className="section-shell">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">{profile.role}</p>
            <h1 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-2xl text-ink/90">{profile.title}</p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{profile.description}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={profile.cta.primary.href}>
                {profile.cta.primary.label}
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </ButtonLink>
              <ButtonLink href={profile.cta.secondary.href} variant="secondary">
                {profile.cta.secondary.label}
                <Mail className="h-4 w-4" strokeWidth={1.8} />
              </ButtonLink>
              <ButtonLink href={profile.cta.resume.href} variant="secondary" download>
                {profile.cta.resume.label}
                <Download className="h-4 w-4" strokeWidth={1.8} />
              </ButtonLink>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" strokeWidth={1.8} />
                {profile.location}
              </span>
              {profile.availability ? (
                <span className="inline-flex items-center gap-2">
                  <BriefcaseBusiness className="h-4 w-4" strokeWidth={1.8} />
                  {profile.availability}
                </span>
              ) : null}
            </div>
          </motion.div>

          <motion.aside
            className="surface-card mx-auto aspect-[4/5] w-full max-w-[340px] overflow-hidden lg:ml-auto lg:mr-0"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            aria-label={profile.profileImage ? 'Profile photo' : 'Profile photo placeholder'}
          >
            {profile.profileImage ? (
              <img
                src={profile.profileImage}
                alt={profile.profileImageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-[#f4f5f3] px-6 text-center">
                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-line bg-white text-muted">
                  <UserRound className="h-12 w-12" strokeWidth={1.25} aria-hidden="true" />
                </div>
                <p className="mt-5 font-display text-xl text-ink">Mukesh Reddy</p>
                <p className="mt-1 text-sm text-muted">Profile photo placeholder</p>
              </div>
            )}
          </motion.aside>
        </div>
      </div>
    </section>
  )
}

export default Hero
