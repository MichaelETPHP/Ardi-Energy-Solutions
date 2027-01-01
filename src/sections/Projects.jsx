import { projects } from '../content'

const Projects = () => (
  <section id='projects' className='section bg-neutral-100'>
    <div className='container-custom'>
      <h2 className='section-title'>Completed projects</h2>

      <div className='mt-8 md:mt-12'>
        {projects.map((project) => (
          <article
            key={project.title}
            className='grid gap-6 border-t border-neutral-400 py-8 last:pb-0 md:py-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20'
          >
            <div>
              <h3 className='text-2xl leading-tight md:text-3xl'>
                {project.title}
              </h3>
              <p className='mt-3 max-w-xl leading-relaxed md:text-lg'>
                {project.text}
              </p>
              <ul className='mt-4 list-disc space-y-1 pl-5 marker:text-red-600'>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <dl className='grid grid-cols-2 gap-x-6 gap-y-5 self-start'>
              {[
                ['Client', project.client],
                ['Year', project.year],
                ['Duration', project.duration],
                ['Team', project.team],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className='text-sm text-neutral-600'>{label}</dt>
                  <dd className='text-lg font-semibold text-neutral-900 md:text-xl'>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default Projects
