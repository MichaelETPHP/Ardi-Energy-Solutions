import { useEffect, useRef, useState } from 'react'
import { HiXMark } from 'react-icons/hi2'
import { letterThumbs } from '../media'
import aceme from '../assets/Recomendations/ACEME CERTIFICAT.jpg'
import efda from '../assets/Recomendations/efda.jpg'
import fca from '../assets/Recomendations/FCA.jpg'
import iom from '../assets/Recomendations/IOM.jpg'
import midroc from '../assets/Recomendations/Midroc.jpg'
import moha from '../assets/Recomendations/Moha Soft Drink.jpg'
import pyramide from '../assets/Recomendations/Pyramide Hotel spa DZ.jpg'
import semic from '../assets/Recomendations/Semic.jpg'
import taff from '../assets/Recomendations/TAFF BB BUSINUS .jpg'
import tsd from '../assets/Recomendations/tsd.jpg'
import walya from '../assets/Recomendations/walya steel.jpg'
import zamra from '../assets/Recomendations/Zamra .jpg'

const letters = [
  { id: 'aceme', name: 'Acme Engineering and Trading', type: 'Training letter', image: aceme },
  { id: 'fca', name: 'Federal Cooperative Agency', type: 'Recommendation', image: fca },
  { id: 'tsd', name: 'TSD Engineering', type: 'Recommendation', image: tsd },
  { id: 'efda', name: 'Ethiopian Interfaith Forum', type: 'Recommendation', image: efda },
  { id: 'iom', name: 'IOM', type: 'Recommendation', image: iom },
  { id: 'midroc', name: 'Midroc', type: 'Recommendation', image: midroc },
  { id: 'moha', name: 'MOHA Soft Drinks', type: 'Recommendation', image: moha },
  { id: 'pyramide', name: 'Pyramid Hotel Spa', type: 'Recommendation', image: pyramide },
  { id: 'semic', name: 'Semic', type: 'Recommendation', image: semic },
  { id: 'taff', name: 'TAFF BB Business', type: 'Recommendation', image: taff },
  { id: 'walya', name: 'Walia Steel Industry', type: 'Recommendation', image: walya },
  { id: 'zamra', name: 'Zamra', type: 'Recommendation', image: zamra },
]

const Certifications = () => {
  const [selected, setSelected] = useState(null)
  const [all, setAll] = useState(false)
  const dialog = useRef(null)

  useEffect(() => {
    if (selected) dialog.current.showModal()
  }, [selected])

  return (
    <section id='certifications' className='section'>
      <div className='container-custom'>
        <h2 className='section-title'>Recommendation letters</h2>
        <p className='section-lead'>
          Letters from organizations we have worked for. Select one to read it.
        </p>

        <ul className='mt-10 grid grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-6'>
          {letters.map((letter, i) => (
            <li
              key={letter.id}
              className={!all && i >= 6 ? 'hidden sm:block' : undefined}
            >
              <button
                type='button'
                onClick={() => setSelected(letter)}
                className='group block w-full text-left'
              >
                <span className='block overflow-hidden rounded-lg border border-neutral-300'>
                  <img
                    src={letterThumbs[letter.id]}
                    alt=''
                    loading='lazy'
                    className='zoom aspect-[3/4] w-full object-cover object-top'
                  />
                </span>
                <span className='mt-2 block text-sm font-medium leading-snug text-neutral-900 sm:text-base'>
                  {letter.name}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {!all && (
          <button
            type='button'
            onClick={() => setAll(true)}
            className='btn btn-line mt-6 w-full sm:hidden'
          >
            Show all {letters.length} letters
          </button>
        )}
      </div>

      <dialog
        ref={dialog}
        aria-label={selected ? `${selected.name} ${selected.type}` : 'Letter'}
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className='lightbox m-auto max-h-[92vh] w-fit max-w-[94vw] overflow-auto rounded-xl bg-white p-0'
      >
        {selected && (
          <>
            <div className='sticky top-0 flex items-center justify-between gap-6 bg-white py-2 pl-5 pr-2'>
              <p className='font-semibold text-neutral-900'>
                {selected.name}, {selected.type.toLowerCase()}
              </p>
              <button
                type='button'
                onClick={() => dialog.current.close()}
                aria-label='Close'
                className='btn h-12 w-12 p-0 text-neutral-900'
              >
                <HiXMark className='h-6 w-6' />
              </button>
            </div>
            <img
              src={selected.image}
              alt={`Letter from ${selected.name}`}
              className='w-[min(94vw,760px)]'
            />
          </>
        )}
      </dialog>
    </section>
  )
}

export default Certifications
