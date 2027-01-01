import { useEffect, useRef, useState } from 'react'
import { HiChevronLeft, HiChevronRight, HiPause, HiPlay } from 'react-icons/hi2'
import { EvPlate } from '../components/EvLogo'
import evImage from '../assets/ev-corner/charger.webp'
import pfcImage from '../assets/sliding1.jpg'
import meterImage from '../assets/sliding2.jpg'

const slides = [
  {
    image: pfcImage,
    title: 'Electromechanical contractor in Addis Ababa',
    text: 'We build MV and LV distribution lines and substations, supply the equipment and keep it running.',
    cta: { href: '#services', label: 'Our services' },
    bg: '#c21215',
  },
  {
    image: meterImage,
    title: 'Metering and power factor correction',
    text: 'Meters, capacitors and controllers, supplied and installed for factories and commercial buildings.',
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
    'btn h-12 w-12 border border-white/40 bg-neutral-900/60 p-0 lg:bg-neutral-900/20 text-white hover:border-white'

  return (
    <section
      id='home'
      aria-roledescription='carousel'
      aria-label='Highlights'
      className='on-dark relative grid min-h-[100svh] overflow-hidden bg-neutral-900 lg:h-[100svh] lg:max-h-[900px] lg:min-h-[640px]'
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
            className='slide relative flex flex-col [grid-area:1/1] lg:block'
            style={{ backgroundColor: slide.bg }}
          >
            {slide.image && (
              <div className='relative order-2 mt-6 min-h-[320px] flex-1 lg:absolute lg:bottom-0 lg:right-0 lg:top-20 lg:mt-0 lg:w-[58%]'>
                <img
                  src={slide.image}
                  alt=''
                  fetchpriority={i === 0 ? 'high' : 'low'}
                  className='absolute inset-0 h-full w-full object-cover object-[60%_20%]'
                />
                <div
                  className='absolute inset-x-0 top-0 h-1/5 lg:h-[12%]'
                  style={{
                    background: `linear-gradient(to bottom, ${slide.bg}, transparent)`,
                  }}
                />
                <div
                  className='absolute inset-y-0 left-0 hidden w-[14%] lg:block'
                  style={{
                    background: `linear-gradient(to right, ${slide.bg}, transparent)`,
                  }}
                />
                <a
                  href='/ev-corner/'
                  className='absolute bottom-[calc(144px+env(safe-area-inset-bottom))] right-5 lg:bottom-auto lg:right-8 lg:top-[9%]'
                >
                  <EvPlate className='px-4 py-3 text-xl lg:px-5 lg:py-4 lg:text-3xl' />
                </a>
              </div>
            )}
            {slide.ev && (
              <div className='order-2 flex min-h-[320px] flex-1 items-start justify-center px-5 pb-36 pt-8 sm:px-8 lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 lg:items-center lg:pb-0 lg:pl-0 lg:pt-24'>
                <div className='relative w-full max-w-[600px]'>
                  <img
                    src={evImage}
                    alt='Electric car connected to a charging station'
                    width='600'
                    height='360'
                    className='w-full rounded-2xl'
                  />
                  <EvPlate className='absolute -bottom-5 left-4 px-5 py-4 text-3xl lg:-bottom-8 lg:-left-6 lg:px-7 lg:py-5 lg:text-5xl' />
                </div>
              </div>
            )}
            <div className='container-custom relative order-1 flex w-full items-start lg:h-full pt-[116px] lg:items-center lg:pb-10 lg:pt-24'>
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
                  <a href='#contact' data-quote={slide.ev ? 'EV charger installation' : undefined} className='btn btn-line-light'>
                    Request a quote
                  </a>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      <div className='absolute inset-x-0 bottom-[calc(80px+env(safe-area-inset-bottom))] z-10 lg:bottom-6'>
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
