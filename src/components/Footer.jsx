import { company, nav } from '../content'

const Footer = () => (
  <footer className='on-dark bg-neutral-900 text-neutral-300'>
    <div className='container-custom grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1.3fr]'>
      <div>
        <p className='text-xl font-bold text-white'>{company.name}</p>
        <p lang='am' className='mt-1'>
          {company.nameAm}
        </p>
        <p className='mt-4 max-w-xs leading-relaxed'>
          Electromechanical contractor and supplier in Addis Ababa, Ethiopia.
        </p>
      </div>

      <nav aria-label='Footer' className='grid grid-cols-2 content-start gap-x-6'>
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className='py-2.5 transition-colors duration-150 hover:text-white'
          >
            {item.label}
          </a>
        ))}
      </nav>

      <address className='space-y-2 not-italic leading-relaxed'>
        <p>{company.address}</p>
        {[
          { href: company.phone.href, label: company.phone.label },
          { href: company.mobile.href, label: company.mobile.label },
          { href: company.telegram, label: 'Telegram' },
          { href: `mailto:${company.email}`, label: company.email },
        ].map((item) => (
          <p key={item.href} className='!mt-0'>
            <a
              href={item.href}
              className='inline-block py-2.5 transition-colors duration-150 hover:text-white'
            >
              {item.label}
            </a>
          </p>
        ))}
      </address>
    </div>
    <div className='container-custom'>
      <p className='border-t border-neutral-700 py-6 text-sm'>
      © {new Date().getFullYear()} {company.name}. All rights reserved.
      </p>
    </div>
  </footer>
)

export default Footer
