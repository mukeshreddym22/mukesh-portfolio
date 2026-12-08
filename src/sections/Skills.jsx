import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import { skillGroups } from '../data/skills'

function Skills() {
  return (
    <section id="skills" className="section-space">
      <div className="section-shell">
        <SectionHeading
          label="Skills"
          title="Technical skills"
          description="Technologies and practices used across enterprise backend development and supporting frontend work."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, index) => (
            <Reveal key={group.name} className="surface-card p-5" delay={index * 0.04}>
              <h3 className="font-display text-lg text-ink">{group.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="rounded-full bg-soft px-3 py-1.5 text-xs font-medium text-ink">
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
