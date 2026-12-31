import { useEffect, useRef, useState } from 'react'
import { HiChevronLeft, HiChevronRight, HiPause, HiPlay } from 'react-icons/hi2'
import EvLogo from '../components/EvLogo'
import pfcImage from '../assets/sliding1.jpg'
import meterImage from '../assets/sliding2.jpg'

const slides = [
  {
    image: pfcImage,
    title: 'Reliable power for Ethiopian industry',
    text: 'Ardi Energy Solutions builds, supplies and maintains MV and LV electrical systems from Addis Ababa.',
    cta: { href: '#services', label: 'Our services' },
    bg: '#c21215',
  },
  {
    image: meterImage,
    title: 'Metering and power factor correction',
    text: 'We supply and install the equipment that measures your power and helps you waste less of it.',
    cta: { href: '#specialized', label: 'Specialized services' },
    bg: '#a01417',
  },
  {
    ev: true,
    title: 'EV charging for homes and businesses',
    text: 'Load assessment, charger installation and maintenance for homes, offices and commercial sites.',
    cta: { href: '/ev-corner/', label: 'Visit EV Corner' },
    bg: '#171717',
  },
]

const Hero = () => {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [held, setHeld] = useState(false)
  const touchX = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPlaying(false)
    }
  }, [])

  useEffect(() => {
    if (!playing || held) return
    const timer = setTimeout(
      () => setCurrent((c) => (c + 1) % slides.length),
      6000
    )
    return () => clearTimeout(timer)
  }, [current, playing, held])

  const go = (step) =>
    setCurrent((c) => (c + step + slides.length) % slides.length)

  const onTouchEnd = (e) => {
    const moved = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(moved) > 48) go(moved < 0 ? 1 : -1)
  }

  const control =
    'btn h-12 w-12 border border-white/40 bg-black/20 p-0 text-white hover:border-white'

  return (
    <section
      id='home'
      aria-roledescription='carousel'
      aria-label='Highlights'
      className='on-dark relative h-[calc(100svh-5rem)] max-h-[760px] min-h-[600px] overflow-hidden bg-neutral-900'
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      {slides.map((slide, i) => {
        const Title = i === 0 ? 'h1' : 'h2'
        return (
          <div
            key={slide.title}
            data-active={i === current}
            className='slide absolute inset-0'
            style={{ backgroundColor: slide.bg }}
          >
            {slide.image && (
              <div className='absolute inset-x-0 bottom-0 h-[52%] lg:inset-y-0 lg:left-auto lg:h-full lg:w-[58%]'>
                <img
                  src={slide.image}
                  alt=''
                  fetchpriority={i === 0 ? 'high' : 'low'}
                  className='h-full w-full object-cover object-[60%_20%]'
                />
                <div
                  className='absolute inset-x-0 top-0 h-1/4 lg:inset-y-0 lg:left-0 lg:right-auto lg:hidden'
                  style={{
                    background: `linear-gradient(to bottom, ${slide.bg}, transparent)`,
                  }}
                />
                <div
                  className='absolute inset-y-0 left-0 hidden w-1/4 lg:block'
                  style={{
                    background: `linear-gradient(to right, ${slide.bg}, transparent)`,
                  }}
                />
              </div>
            )}
            {slide.ev && (
              <div className='absolute inset-x-0 bottom-28 flex justify-center lg:inset-y-0 lg:left-auto lg:right-0 lg:w-1/2 lg:items-center'>
                <EvLogo light className='text-6xl xl:text-8xl' />
              </div>
            )}
            <div className='container-custom relative flex h-full items-start pt-10 lg:items-center lg:pb-16 lg:pt-0'>
              <div className='slide-copy lg:w-[46%]'>
                <Title className='text-[2.1rem] leading-[1.1] tracking-tight text-white sm:text-5xl xl:text-6xl'>
                  {slide.title}
                </Title>
                <p className='mt-4 max-w-md text-lg leading-relaxed text-white/90'>
                  {slide.text}
                </p>
                <div className='mt-7 flex flex-wrap gap-3'>
                  <a href={slide.cta.href} className='btn btn-white'>
                    {slide.cta.label}
                  </a>
                  <a href='#contact' className='btn btn-line-light'>
                    Contact us
                  </a>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      <div className='absolute inset-x-0 bottom-5 z-10'>
        <div className='container-custom flex items-center gap-2'>
          <button type='button' className={control} onClick={() => go(-1)} aria-label='Previous slide'>
            <HiChevronLeft className='h-5 w-5' />
          </button>
          <button type='button' className={control} onClick={() => go(1)} aria-label='Next slide'>
            <HiChevronRight className='h-5 w-5' />
          </button>
          <button
            type='button'
            className={control}
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? 'Pause slides' : 'Play slides'}
          >
            {playing ? <HiPause className='h-5 w-5' /> : <HiPlay className='h-5 w-5' />}
          </button>
          <p className='ml-2 font-medium tabular-nums text-white'>
            {current + 1} / {slides.length}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
