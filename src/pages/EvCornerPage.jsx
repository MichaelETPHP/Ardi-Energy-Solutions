import { EvPlate } from '../components/EvLogo'
import evImage from '../assets/ev-corner/charger.webp'
import { company, evFaq, evServices } from '../content'
import { evPosts } from '../media'

const EvCornerPage = () => (
  <>
    <section className='on-dark bg-neutral-900 text-neutral-300'>
      <div className='container-custom grid items-center gap-12 pb-16 pt-32 md:grid-cols-2 md:pb-28 md:pt-44'>
        <div>
          <h1 className='text-4xl leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl'>
            EV charger installation in Addis Ababa
          </h1>
          <p className='mt-5 max-w-xl text-lg leading-relaxed'>
            EV Corner is the electric vehicle charging service of Ardi Energy
            Solutions. The team that builds power distribution systems also
            connects your charger.
          </p>
          <div className='mt-8 flex flex-wrap gap-3'>
            <a href={company.mobile.href} className='btn btn-white'>
              Call {company.mobile.label}
            </a>
            <a href='#contact' className='btn btn-line-light'>
              Request a quote
            </a>
          </div>
        </div>
        <div className='relative w-full max-w-[600px]'>
          <img
            src={evImage}
            alt='Electric car connected to a charging station'
            width='600'
            height='360'
            className='w-full rounded-2xl'
          />
          <EvPlate className='absolute -bottom-6 left-4 px-5 py-4 text-3xl lg:-left-6 lg:text-5xl' />
        </div>
      </div>
    </section>

    <section id='ev-services' className='section'>
      <div className='container-custom'>
        <h2 className='section-title'>What EV Corner does</h2>
        <ul className='mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3'>
          {evServices.map((service) => (
            <li key={service.title} className='border-t border-neutral-300 pt-4'>
              <h3 className='text-xl'>{service.title}</h3>
              <p className='mt-2 leading-relaxed'>{service.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    {evPosts.length > 0 && (
      <section className='section bg-neutral-100'>
        <div className='container-custom'>
          <h2 className='section-title'>From EV Corner</h2>
          <ul className='mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4'>
            {evPosts.map((src) => (
              <li key={src}>
                <img
                  src={src}
                  alt='EV Corner post'
                  loading='lazy'
                  className='aspect-square w-full rounded-lg object-cover'
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
    )}

    <section className='section bg-neutral-100'>
      <div className='container-custom grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20'>
        <h2 className='section-title'>Common questions</h2>
        <dl className='space-y-8'>
          {evFaq.map(({ q, a }) => (
            <div key={q}>
              <dt className='text-xl font-semibold text-neutral-900'>{q}</dt>
              <dd className='mt-2 max-w-2xl text-lg leading-relaxed'>{a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  </>
)

export default EvCornerPage
