import { useState } from 'react'
import { HiPlus } from 'react-icons/hi2'
import { services } from '../content'

const Services = () => {
  const [open, setOpen] = useState(0)

  return (
    <section id='services' className='section bg-neutral-100'>
      <div className='container-custom grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20'>
        <div className='lg:sticky lg:top-32 lg:self-start'>
          <h2 className='section-title'>Electrical engineering services</h2>
          <p className='section-lead'>
            Design, construction, installation, testing and maintenance for
            power distribution systems.
          </p>
        </div>

        <div className='border-t border-neutral-300'>
          {services.map((service, i) => {
            const isOpen = open === i
            return (
              <div key={service.title} className='border-b border-neutral-300'>
                <h3>
                  <button
                    type='button'
                    aria-expanded={isOpen}
                    aria-controls={`service-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className='flex w-full items-center justify-between gap-6 py-5 text-left text-xl transition-colors duration-150 hover:text-red-600'
                  >
                    {service.title}
                    <HiPlus
                      aria-hidden='true'
                      className={`h-6 w-6 shrink-0 text-red-600 transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div id={`service-${i}`} className='fold' data-open={isOpen}>
                  <div>
                    <p className='max-w-xl leading-relaxed'>{service.text}</p>
                    <ul className='grid gap-x-8 gap-y-2 py-5 sm:grid-cols-2'>
                      {service.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <p className='mb-4 flex flex-wrap gap-x-6'>
                      <a
                        href='#contact'
                        data-quote={service.quote}
                        className='text-link inline-block py-2.5'
                      >
                        Request a quote
                      </a>
                      {service.link && (
                        <a
                          href={service.link.href}
                          className='text-link inline-block py-2.5'
                        >
                          {service.link.label}
                        </a>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
