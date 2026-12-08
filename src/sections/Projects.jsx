import ProjectCard from '../components/ui/ProjectCard'
import SectionHeading from '../components/ui/SectionHeading'
import { projects } from '../data/projects'

function Projects() {
  return (
    <section id="projects" className="section-space">
      <div className="section-shell">
        <SectionHeading
          label="Projects"
          title="Selected professional work"
          description="Representative work from my professional roles. Descriptions are generalized and avoid confidential implementation details."
        />

        {projects.length ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        ) : (
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted">
            Independent demonstration projects will be added separately as they are completed.
          </p>
        )}
      </div>
    </section>
  )
}

export default Projects
