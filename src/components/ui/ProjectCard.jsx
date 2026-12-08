import { motion } from 'framer-motion'
function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="surface-card overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
    >
      {project.image ? (
        <div className="overflow-hidden border-b border-line">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-56 w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        </div>
      ) : null}

      <div className="space-y-4 p-5">
        {project.context ? <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{project.context}</p> : null}
        <h3 className="font-display text-xl text-ink">{project.title}</h3>
        <p className="text-sm leading-relaxed text-muted">{project.description}</p>

        <ul className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <li key={tech} className="rounded-full bg-soft px-3 py-1 text-xs font-medium text-ink">
              {tech}
            </li>
          ))}
        </ul>

      </div>
    </motion.article>
  )
}

export default ProjectCard
