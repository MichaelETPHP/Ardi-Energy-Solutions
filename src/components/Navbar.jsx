import { useEffect, useState } from 'react'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import logo from '../assets/brand/ardi-logo.webp'
import { company, nav } from '../content'
import { isEvPage } from '../seo'

const Navbar = ({ path }) => {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(isEvPage(path) ? '/ev-corner/' : '')

  useEffect(() => {
    if (isEvPage(path)) return
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`/#${e.target.id}`)
        }),
      { rootMargin: '-30% 0px -65% 0px' }
    )
    document
      .querySelectorAll('main > section[id]')
      .forEach((section) => seen.observe(section))
    return () => seen.disconnect()
  }, [path])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const linkColor = (href) =>
    active === href ? 'text-red-600' : 'text-neutral-700 hover:text-red-600'

  return (
    <header className='sticky top-0 z-50 border-b border-neutral-200 bg-white'>
      <div className='container-custom flex h-20 items-center justify-between gap-6'>
        <a href='/' className='shrink-0'>
          <img
            src={logo}
            alt='Ardi Energy Solutions, home'
            width='659'
            height='282'
            className='h-14 w-auto sm:h-16'
          />
        </a>

        <nav aria-label='Main' className='hidden items-center gap-7 lg:flex'>
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? 'true' : undefined}
              className={`py-2 font-medium transition-colors duration-150 ${linkColor(item.href)}`}
            >
              {item.label}
            </a>
          ))}
          <a href={company.mobile.href} className='btn btn-red px-5'>
            Call us
          </a>
        </nav>

        <button
          type='button'
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls='mobile-menu'
          aria-label={open ? 'Close menu' : 'Open menu'}
          className='-mr-2 grid h-12 w-12 place-items-center text-neutral-900 lg:hidden'
        >
          {open ? <HiXMark className='h-7 w-7' /> : <HiBars3 className='h-7 w-7' />}
        </button>
      </div>

      <nav
        id='mobile-menu'
        aria-label='Mobile'
        data-open={open}
        className='menu absolute inset-x-0 top-full border-b border-neutral-200 bg-white shadow-lg lg:hidden'
      >
        <div className='container-custom py-4'>
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block py-3 text-lg font-medium ${linkColor(item.href)}`}
            >
              {item.label}
            </a>
          ))}
          <a href={company.mobile.href} className='btn btn-red mt-3 w-full'>
            Call {company.mobile.label}
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
