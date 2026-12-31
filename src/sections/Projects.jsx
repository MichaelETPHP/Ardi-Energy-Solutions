import { projects } from '../content'

const Projects = () => (
  <section id='projects' className='section bg-neutral-100'>
    <div className='container-custom'>
      <h2 className='section-title'>Completed projects</h2>

      <div className='mt-10 grid gap-6 lg:grid-cols-2'>
        {projects.map((project) => (
          <article
            key={project.title}
            className='flex flex-col rounded-xl bg-white p-7 md:p-9'
          >
            <p className='font-semibold text-red-600'>{project.client}</p>
            <h3 className='mt-2 text-2xl leading-snug'>{project.title}</h3>
            <p className='mt-4 leading-relaxed'>{project.text}</p>
            <ul className='mt-5 space-y-2'>
              {project.highlights.map((item) => (
                <li key={item} className='flex gap-3 font-medium text-neutral-900'>
                  <span
                    aria-hidden='true'
                    className='mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-red-600'
                  />
                  {item}
                </li>
              ))}
            </ul>
            <dl className='mt-auto grid grid-cols-3 gap-4 pt-8'>
              {[
                ['Duration', project.duration],
                ['Team', project.team],
                ['Year', project.year],
              ].map(([label, value]) => (
                <div key={label} className='border-t border-neutral-300 pt-3'>
                  <dt className='text-sm text-neutral-600'>{label}</dt>
                  <dd className='font-semibold text-neutral-900'>{value}</dd>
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
