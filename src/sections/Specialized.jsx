import EvLogo from '../components/EvLogo'
import capacitor from '../assets/brand/capacitor.webp'
import evImage from '../assets/ev-corner/charger.webp'
import { HiPlay } from 'react-icons/hi2'
import { pfcYoutubeId } from '../content'
import { panelPhotos, pfcVideo } from '../media'

const hasVideo = Boolean(pfcYoutubeId || pfcVideo)

const others = [
  {
    title: 'Transformer oil treatment',
    text: 'Oil analysis, treatment and maintenance, so the transformer lasts longer.',
  },
  {
    title: 'SF6 gas refilling',
    text: 'Gas refilling and maintenance for high-voltage switchgear.',
  },
  {
    title: 'Cable joints and termination',
    text: 'Jointing and termination of power cables, checked before handover.',
  },
]

const Specialized = () => (
  <section id='specialized' className='on-dark section bg-neutral-900 text-neutral-300'>
    <div className='container-custom'>
      <h2 className='section-title text-white'>Specialized services</h2>

      <div className='mt-10 overflow-hidden rounded-2xl lg:grid lg:grid-cols-[1.5fr_1fr]'>
        <article className='relative overflow-hidden bg-[#c21215] text-white'>
          {pfcYoutubeId && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${pfcYoutubeId}`}
              title='Power factor correction TV video by Ardi Energy Solutions'
              loading='lazy'
              allow='encrypted-media; picture-in-picture'
              allowFullScreen
              className='aspect-video w-full bg-neutral-900'
            />
          )}
          {!pfcYoutubeId && pfcVideo && (
            <video
              src={pfcVideo}
              controls
              playsInline
              preload='metadata'
              aria-label='Power factor correction TV spot'
              className='aspect-video w-full bg-neutral-900'
            />
          )}
          <div className={`relative z-10 p-6 md:p-10 ${hasVideo ? '' : 'w-[64%] py-10 md:py-20'}`}>
            <h3 className='text-2xl leading-tight text-white md:text-4xl'>
              Power factor correction
            </h3>
            <p className='mt-3 max-w-sm leading-relaxed text-white md:text-lg'>
              Analysis, design and installation of capacitor systems that cut
              reactive power.
            </p>
            <a
              href='#contact'
              data-quote='Power factor correction'
              className='btn btn-white mt-6'
            >
              Request a quote
            </a>
            {!hasVideo && (
              <p className='mt-6 flex items-center gap-2 font-medium text-white'>
                <HiPlay aria-hidden='true' className='h-5 w-5 shrink-0' />
                TV video coming soon
              </p>
            )}
          </div>
          {!hasVideo && (
            <img
              src={capacitor}
              alt='Power factor correction capacitor supplied by Ardi'
              loading='lazy'
              className='absolute -right-6 top-0 h-full w-[46%] object-cover object-[45%_30%] md:right-0 md:w-[38%]'
            />
          )}
        </article>

        <article className='bg-white text-neutral-700'>
          <img
            src={evImage}
            alt='Electric car connected to a charging station'
            width='600'
            height='360'
            loading='lazy'
            className='aspect-[5/3] w-full object-cover'
          />
          <div className='p-6 md:p-8'>
            <h3>
              <EvLogo className='text-4xl md:text-5xl' />
            </h3>
            <p className='mt-4 max-w-sm leading-relaxed md:text-lg'>
              EV chargers installed with the load check, panel work and
              protection they need.
            </p>
            <a href='/ev-corner/' className='text-link mt-3 inline-block py-2.5'>
              Visit EV Corner
            </a>
          </div>
        </article>
      </div>

      <article className='mt-4 overflow-hidden rounded-2xl bg-neutral-800 md:mt-6'>
        {panelPhotos.length > 0 && (
          <ul className='grid grid-cols-2 gap-1 lg:grid-cols-4'>
            {panelPhotos.map((src) => (
              <li key={src}>
                <img
                  src={src}
                  alt='Distribution panel board work by Ardi'
                  loading='lazy'
                  className='aspect-[4/3] w-full object-cover'
                />
              </li>
            ))}
          </ul>
        )}
        <div className='p-6 md:flex md:items-center md:justify-between md:gap-10 md:p-10'>
          <div>
            <h3 className='text-2xl leading-tight text-white md:text-3xl'>
              Distribution panel board work
            </h3>
            <p className='mt-3 max-w-2xl leading-relaxed md:text-lg'>
              Main and sub distribution boards: design, assembly, installation,
              testing and repair.
            </p>
          </div>
          <a
            href='#contact'
            data-quote='Distribution panel boards'
            className='btn btn-white mt-6 md:mt-0'
          >
            Request a quote
          </a>
        </div>
      </article>

      <div className='mt-4 md:mt-10 md:grid md:grid-cols-3 md:gap-x-10'>
        {others.map((item) => (
          <article
            key={item.title}
            className='border-b border-neutral-700 py-5 last:border-0 md:border-0'
          >
            <h3 className='text-xl text-white'>{item.title}</h3>
            <p className='mt-2 leading-relaxed'>{item.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default Specialized
