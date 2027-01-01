import { useState } from 'react'
import { HiPlus } from 'react-icons/hi2'
import transformer from '../assets/brand/transformer.webp'
import { products } from '../content'

const groups = [
  { id: 'distribution', label: 'Distribution' },
  { id: 'tools', label: 'Tools' },
]

const Products = () => {
  const [active, setActive] = useState('distribution')
  const [open, setOpen] = useState(null)

  return (
    <section id='products' className='section'>
      <div className='container-custom'>
        <div className='md:flex md:items-end md:justify-between md:gap-10'>
          <div>
            <h2 className='section-title'>Equipment and tools</h2>
            <p className='section-lead'>
              We manufacture, import and supply MV and LV distribution
              equipment, tools and safety gear.
            </p>
          </div>
          <div
            role='group'
            aria-label='Product category'
            className='mt-6 inline-flex shrink-0 rounded-full bg-neutral-100 p-1'
          >
            {groups.map((group) => (
              <button
                key={group.id}
                type='button'
                aria-pressed={active === group.id}
                onClick={() => {
                  setActive(group.id)
                  setOpen(null)
                }}
                className={`btn min-h-[44px] ${
                  active === group.id ? 'btn-red' : 'text-neutral-700 hover:text-neutral-900'
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
        </div>

        {groups.map((group) => (
          <div key={group.id} hidden={active !== group.id} className='mt-8 md:mt-12'>
            {products[group.id].map((product) => {
              const isOpen = open === product.name
              const id = product.name.replace(/\W+/g, '-').toLowerCase()
              return (
                <div
                  key={product.name}
                  className='border-t border-neutral-300 md:grid md:grid-cols-[1fr_2fr] md:gap-10 md:py-6'
                >
                  <h3 className='text-lg md:text-xl'>
                    <button
                      type='button'
                      aria-expanded={isOpen}
                      aria-controls={id}
                      onClick={() => setOpen(isOpen ? null : product.name)}
                      className='flex w-full items-center justify-between gap-4 py-4 text-left md:hidden'
                    >
                      {product.name}
                      <HiPlus
                        aria-hidden='true'
                        className={`h-5 w-5 shrink-0 text-red-600 transition-transform duration-200 ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                      />
                    </button>
                    <span className='hidden md:inline'>{product.name}</span>
                  </h3>
                  <div id={id} className='fold fold-phone' data-open={isOpen}>
                    <div>
                      <ul className='grid gap-x-10 gap-y-2 pb-5 md:grid-cols-2 md:pb-0'>
                        {product.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ))}

        <div className='mt-8 overflow-hidden rounded-2xl bg-neutral-100 md:mt-12 md:grid md:grid-cols-[1fr_1.4fr]'>
          <img
            src={transformer}
            alt='Distribution transformer and transmission towers'
            loading='lazy'
            className='h-52 w-full object-cover object-bottom md:h-full md:max-h-80'
          />
          <div className='p-6 md:self-center md:p-10'>
            <h3 className='text-2xl'>Bulk and custom orders</h3>
            <p className='mt-2 max-w-md leading-relaxed'>
              We quote for bulk supply and manufacture equipment to your
              specifications.
            </p>
            <a
              href='#contact'
              data-quote='Equipment and tools supply'
              className='btn btn-red mt-5'
            >
              Request a quote
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Products
