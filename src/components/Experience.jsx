import { motion } from 'framer-motion';
import { achievements, experience, projects } from '../data/resumeData';

export default function Experience() {
  return (
    <section id="experience" className="section-pad bg-white/[0.015]">
      <div className="container-px mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-sm text-accent-signal">Experience</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            From mobile apps to enterprise web
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Timeline */}
          <div className="space-y-12">
            {experience.map((job, idx) => {
              const jobProjects = projects.filter((p) => p.companyId === job.id);
              const isLast = idx === experience.length - 1;

              return (
                <div key={job.id} className="relative pl-8">
                  <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-signal" />
                  {!isLast && (
                    <span className="absolute left-[5px] top-5 -bottom-12 w-px bg-fg-muted/20" />
                  )}

                  <p className="font-mono text-xs font-medium text-fg-muted">{job.period}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold">{job.title}</h3>
                  <p className="text-sm text-fg-secondary">
                    {job.location ? `${job.company} · ${job.location}` : job.company}
                    {job.focus ? ` — ${job.focus}` : ''}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-fg-secondary">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg-muted/60" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  {jobProjects.length > 0 && (
                    <div className="mt-6 space-y-4 border-l border-dashed border-fg-muted/20 pl-6">
                      {jobProjects.map((p, i) => (
                        <motion.div
                          key={p.id}
                          initial={{ opacity: 0, x: 16 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: '-60px' }}
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                          className="relative"
                        >
                          <span className="absolute -left-[26px] top-1.5 h-2 w-2 rounded-full bg-fg-muted/60" />
                          <p className="font-mono text-xs font-medium text-accent-signal">Key Project</p>
                          <p className="text-sm font-medium text-fg-primary">{p.name}</p>
                          <p className="text-xs text-fg-muted">{p.role}</p>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Achievements */}
          <div className="grid grid-cols-2 gap-4">
            {achievements.map((a, i) => (
              <motion.div
                key={a.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-tile p-5"
              >
                <p className="font-display text-2xl font-semibold text-accent-signal">{a.stat}</p>
                <p className="mt-2 text-sm font-semibold text-fg-heading">{a.label}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">{a.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
