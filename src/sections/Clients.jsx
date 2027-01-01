import { useState } from 'react'
import { clientLogos } from '../media'

// `id` is the file name in src/assets/clients. A client without a logo file
// is shown by name.
const clients = [
  { id: 'yiha', name: 'Yiha Real Estate PLC', nameAm: 'ይሃ ሪል ስቴት ኃ/የተ/የግ/ማ' },
  { id: 'getu', name: 'Getu Commercial PLC', nameAm: 'ጌቱ ኮሜርሻል ኃ/የተ/የግ/ማ' },
  { id: 'midroc', name: 'Midroc Investment Group' },
  { id: 'unicef', name: 'UNICEF' },
  { id: 'iom', name: 'IOM UN Migration' },
  { id: 'prime-minister', name: 'Office of the Prime Minister of Ethiopia' },
  { id: 'china-electric', name: 'China Electric Power Equipment and Technology' },
  { id: 'ethio-engineering', name: 'Ethio Engineering Group' },
  { id: 'moha', name: 'MOHA Soft Drinks' },
  { id: 'nebe', name: 'National Election Board of Ethiopia' },
  { id: 'abay-bank', name: 'Abay Bank' },
  { id: 'habesha', name: 'Habesha' },
  { id: 'uk-aid', name: 'UK Aid' },
  { id: 'walia-steel', name: 'Walia Steel Industry' },
  { id: 'kobil', name: 'Kobil' },
  { id: 'ilri', name: 'International Livestock Research Institute' },
  { id: 'awash-wine', name: 'Awash Wine' },
  { id: 'metropolitan', name: 'Metropolitan Real Estate PLC' },
  { id: 'waryt', name: 'Waryt' },
  { id: 'yetebaberut', name: 'Yetebaberut' },
  { id: 'zamra', name: 'Zamra' },
  { id: 'zamil-steel', name: 'Zamil Steel' },
  { id: 'steely-rmi', name: 'Steely RMI' },
  { id: 'taf-oil', name: 'TAF Oil PLC' },
  { id: 'testi', name: 'Testi Coffee' },
  { id: 'kolya', name: 'Kolya Manufacturing' },
  { id: 'lion-insurance', name: 'Lion Insurance' },
  { id: 'kaldis', name: "Kaldi's Coffee" },
  { id: 'dkt', name: 'DKT Ethiopia' },
  { id: 'religions-for-peace', name: 'Religions for Peace' },
  { id: 'emu', name: 'EMU General Importer' },
  { id: 'silafrica', name: 'Silafrica' },
  { id: 'dbu', name: 'DBU' },
  { id: 'deluxe-furniture', name: 'Deluxe Furniture' },
  { id: 'abbahawa', name: 'Abbahawa Coffee' },
  { id: 'abyssinia', name: 'Abyssinia' },
  { id: 'enat', name: 'ENAT Real Estate' },
  { id: 'akkoo', name: 'Akkoo Coffee' },
  { id: 'alpha', name: 'Alpha' },
  { id: 'china-comservice', name: 'China Comservice' },
  { id: 'fca', name: 'Federal Cooperative Agency' },
  { id: 'obn', name: 'OBN' },
  { id: 'royal-ceramic', name: 'Royal Ceramic' },
  { id: 'yotek', name: 'Yotek Construction PLC' },
  { id: 'wudassie', name: 'Wudassie Diagnostic Center' },
  { id: 'giant-eagle', name: 'Giant Eagle Trading' },
  { id: 'jenboro', name: 'Jenboro Real Estate' },
  { id: 'kasma', name: 'Kasma' },
  { id: 'akles', name: 'Akles Paper' },
]

const FIRST = 18

const Clients = () => {
  const [all, setAll] = useState(false)

  return (
    <section id='clients' className='pb-16 md:pb-24'>
      <div className='container-custom'>
        <h2 className='section-title'>Trusted clients</h2>
        <p className='section-lead'>
          Factories, banks, real estate companies, public institutions and
          international organizations.
        </p>

        <ul className='mt-10 grid grid-cols-3 gap-x-4 gap-y-3 md:gap-x-10 lg:grid-cols-6'>
          {clients.map((client, i) => {
            const logo = clientLogos[client.id]
            return (
              <li
                key={client.id}
                hidden={!all && i >= FIRST}
                className='h-20 py-2 md:h-28 md:py-4'
              >
                {logo ? (
                  <img
                    src={logo}
                    alt={client.name}
                    loading='lazy'
                    className='h-full w-full object-contain'
                  />
                ) : (
                  <div className='flex h-full flex-col items-center justify-center text-center'>
                    <p className='text-sm font-semibold leading-tight text-neutral-900 md:text-base'>
                      {client.name}
                    </p>
                    <p lang='am' className='mt-1 hidden text-xs md:block'>
                      {client.nameAm}
                    </p>
                  </div>
                )}
              </li>
            )
          })}
        </ul>

        <button
          type='button'
          aria-expanded={all}
          onClick={() => setAll(!all)}
          className='btn btn-line mt-8 w-full sm:w-auto'
        >
          {all ? 'Show fewer' : `Show all ${clients.length} clients`}
        </button>
      </div>
    </section>
  )
}

export default Clients
