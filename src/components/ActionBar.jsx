import { useEffect, useState } from 'react'
import { FaPhoneAlt, FaTelegramPlane } from 'react-icons/fa'
import { company } from '../content'

// Phone and tablet only. Leaves while the contact section is on screen, so it
// never covers the form or sits on top of the keyboard.
const ActionBar = () => {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const contact = document.getElementById('contact')
    const seen = new IntersectionObserver(
      ([entry]) =>
        setHidden(entry.isIntersecting || entry.boundingClientRect.top < 0),
      { rootMargin: '0px 0px -25% 0px' }
    )
    seen.observe(contact)
    return () => seen.disconnect()
  }, [])

  return (
    <nav
      aria-label='Quick contact'
      data-hidden={hidden}
      className='action-bar fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white lg:hidden'
    >
      <div className='mx-auto grid max-w-xl grid-cols-[1fr_1.15fr_1.6fr] gap-2 px-3 py-2'>
        <a href={company.mobile.href} className='btn btn-soft px-0 text-[15px]'>
          <FaPhoneAlt aria-hidden='true' className='mr-2 hidden h-4 w-4 min-[370px]:block' />
          Call
        </a>
        <a
          href={company.telegram}
          target='_blank'
          rel='noopener noreferrer'
          className='btn btn-soft px-0 text-[15px]'
        >
          <FaTelegramPlane aria-hidden='true' className='mr-1.5 hidden h-5 w-5 min-[370px]:block' />
          Telegram
        </a>
        <a href='#contact' className='btn btn-red px-0 text-[15px]'>
          Request a quote
        </a>
      </div>
    </nav>
  )
}

export default ActionBar
