import { useState } from 'react'
import { products } from '../content'

const groups = [
  { id: 'distribution', label: 'Distribution equipment' },
  { id: 'tools', label: 'Tools and equipment' },
]

const Products = () => {
  const [active, setActive] = useState('distribution')

  return (
    <section id='products' className='section'>
      <div className='container-custom'>
        <h2 className='section-title'>Equipment and tools</h2>
        <p className='section-lead'>
          We manufacture, import and supply MV and LV distribution equipment,
          tools and safety gear.
        </p>

        <div
          role='group'
          aria-label='Product category'
          className='mt-8 grid grid-cols-2 rounded-lg bg-neutral-100 p-1 sm:inline-grid'
        >
          {groups.map((group) => (
            <button
              key={group.id}
              type='button'
              aria-pressed={active === group.id}
              onClick={() => setActive(group.id)}
              className={`min-h-[48px] rounded-md px-4 font-semibold transition-colors duration-150 sm:px-6 ${
                active === group.id
                  ? 'bg-neutral-900 text-white'
                  : 'text-neutral-700 hover:text-neutral-900'
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>

        {groups.map((group) => (
          <div
            key={group.id}
            hidden={active !== group.id}
            className={
              active === group.id
                ? 'mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3'
                : undefined
            }
          >
            {products[group.id].map((product) => (
              <div key={product.name}>
                <h3 className='border-b-2 border-red-600 pb-3 text-xl'>
                  {product.name}
                </h3>
                <ul className='mt-3 divide-y divide-neutral-200'>
                  {product.items.map((item) => (
                    <li key={item} className='py-2'>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div
              className={`flex flex-col items-start justify-center rounded-xl bg-neutral-100 p-7 ${
                group.id === 'tools' ? 'sm:col-span-2' : ''
              }`}
            >
              <h3 className='text-2xl'>Bulk or custom order?</h3>
              <p className='mt-3 max-w-md leading-relaxed'>
                We quote for bulk supply and can manufacture equipment to your
                specifications.
              </p>
              <a href='#contact' className='btn btn-red mt-6'>
                Request a quote
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Products
