import { useEffect, useState } from 'react'
import { FaPhoneAlt, FaTelegramPlane } from 'react-icons/fa'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import logo from '../assets/brand/ardi-logo.webp'
import santaHat from '../assets/brand/santa-hat.png'
import { company, holidayMode, nav } from '../content'
import { isEvPage } from '../seo'

const quickLinks = [
  { href: company.telegram, label: 'Telegram', icon: FaTelegramPlane, external: true },
  { href: company.mobile.href, label: `Call ${company.mobile.label}`, icon: FaPhoneAlt },
]

const Navbar = ({ path }) => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(isEvPage(path) ? '/ev-corner/' : '/')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (isEvPage(path)) return
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const href = e.target.id === 'home' ? '/' : `/#${e.target.id}`
          if (nav.some((item) => item.href === href)) setActive(href)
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
    <header className='pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4'>
      <div
        className={`header-bar pointer-events-auto relative mx-auto max-w-6xl bg-white shadow-lg ${
          scrolled || open ? 'rounded-2xl' : 'rounded-[36px]'
        }`}
      >
        <div className='flex h-20 items-center justify-between pl-5 pr-3 sm:px-7'>
          <a href='/' className='relative shrink-0'>
            <img
              src={logo}
              alt='Ardi Energy Solutions, home'
              width='659'
              height='283'
              className='h-[68px] w-auto'
            />
            {holidayMode && (
              <img
                src={santaHat}
                alt=''
                width='224'
                height='198'
                className='pointer-events-none absolute left-[4%] top-[-20%] h-auto w-[25%] max-w-none select-none'
              />
            )}
          </a>

          <nav aria-label='Main' className='hidden items-center lg:flex'>
            {nav.map((item, i) => (
              <span key={item.href} className='flex items-center'>
                {i > 0 && (
                  <span aria-hidden='true' className='mx-3 h-4 w-px bg-neutral-300 xl:mx-4' />
                )}
                <a
                  href={item.href}
                  aria-current={active === item.href ? 'true' : undefined}
                  className={`py-3 font-medium transition-colors duration-150 ${linkColor(item.href)}`}
                >
                  {item.label}
                </a>
              </span>
            ))}
            <span className='ml-6 flex gap-2'>
              {quickLinks.map(({ href, label, icon: Icon, external }) => (
                <a
                  key={href}
                  href={href}
                  aria-label={label}
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className='btn btn-soft h-11 min-h-0 w-11 p-0'
                >
                  <Icon className='h-4 w-4' />
                </a>
              ))}
            </span>
          </nav>

          <button
            type='button'
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls='mobile-menu'
            aria-label={open ? 'Close menu' : 'Open menu'}
            className='grid h-12 w-12 place-items-center rounded-full text-neutral-900 lg:hidden'
          >
            {open ? <HiXMark className='h-7 w-7' /> : <HiBars3 className='h-7 w-7' />}
          </button>
        </div>

        <nav
          id='mobile-menu'
          aria-label='Mobile'
          data-open={open}
          className='menu absolute inset-x-0 top-full mt-2 max-h-[calc(100svh-208px)] overflow-y-auto rounded-2xl bg-white px-5 py-3 shadow-lg lg:hidden'
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block border-b border-neutral-200 py-3 text-lg font-medium last:border-0 ${linkColor(item.href)}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
