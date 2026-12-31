import EvLogo from '../components/EvLogo'
import pfcImage from '../assets/sliding1.jpg'
import { pfcVideo } from '../media'

const others = [
  {
    title: 'Transformer oil treatment',
    text: 'Oil analysis, treatment and maintenance to keep transformers performing and lasting longer.',
  },
  {
    title: 'SF6 gas refilling',
    text: 'SF6 gas refilling and maintenance for high-voltage switchgear and equipment.',
  },
  {
    title: 'Cable joint and termination',
    text: 'Cable jointing and termination with precise installation and quality checks.',
  },
]

const Specialized = () => (
  <section id='specialized' className='on-dark section bg-neutral-900 text-neutral-300'>
    <div className='container-custom'>
      <h2 className='section-title text-white'>Specialized services</h2>
      <p className='section-lead text-neutral-300'>
        Focused work on the equipment that keeps a supply safe and efficient.
      </p>

      <div className='mt-12 grid gap-5 lg:grid-cols-3'>
        <article className='flex flex-col overflow-hidden rounded-xl bg-[#c21215] text-white lg:col-span-2 lg:row-span-2'>
          {pfcVideo ? (
            <video
              src={pfcVideo}
              poster={pfcImage}
              controls
              playsInline
              preload='none'
              aria-label='Power factor correction TV spot'
              className='aspect-video w-full bg-black'
            />
          ) : (
            <img
              src={pfcImage}
              alt='Ardi Energy Solutions team member holding a power factor correction capacitor'
              loading='lazy'
              className='aspect-video w-full object-cover object-[50%_25%]'
            />
          )}
          <div className='p-7 md:p-9'>
            <h3 className='text-2xl text-white md:text-3xl'>
              Power factor correction (PFC)
            </h3>
            <p className='mt-3 max-w-xl text-lg leading-relaxed text-white/90'>
              Analysis, design and installation of power factor correction
              systems that improve electrical efficiency.
            </p>
          </div>
        </article>

        <article className='flex flex-col rounded-xl bg-white p-7 text-neutral-700'>
          <h3>
            <EvLogo className='text-3xl' />
          </h3>
          <p className='mt-4 leading-relaxed'>
            EV charger installation, with the load assessment, panel work and
            protection it needs.
          </p>
          <a href='/ev-corner/' className='text-link mt-auto pt-5'>
            Visit EV Corner
          </a>
        </article>

        <article className='rounded-xl bg-neutral-800 p-7'>
          <h3 className='text-2xl text-white'>Distribution panel boards</h3>
          <p className='mt-3 leading-relaxed'>
            Panel board works for buildings and industry:
          </p>
          <ul className='mt-3 space-y-1.5'>
            <li>Main and sub distribution boards</li>
            <li>Panel design and assembly</li>
            <li>Installation and cable termination</li>
            <li>Testing, upgrades and repair</li>
          </ul>
        </article>

        {others.map((item) => (
          <article key={item.title} className='rounded-xl bg-neutral-800 p-7'>
            <h3 className='text-xl text-white'>{item.title}</h3>
            <p className='mt-3 leading-relaxed'>{item.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default Specialized
