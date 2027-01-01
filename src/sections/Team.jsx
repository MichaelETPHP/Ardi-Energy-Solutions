import { teamPhotos } from '../media'

// `id` is the photo's file name in src/assets/teams. Add a role when known.
const team = [
  { id: 'fiseha', name: 'Fiseha Menbere', role: 'CEO and founder' },
  { id: 'abdu', name: 'Abdu' },
  { id: 'endalk', name: 'Endalk' },
]

const pictured = team.filter((person) => teamPhotos[person.id])
const named = team.filter((person) => !teamPhotos[person.id])

const Team = () => (
  <section id='team' className='section bg-neutral-100'>
    <div className='container-custom'>
      <h2 className='section-title'>Our team</h2>

      <ul className='mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-12 md:grid-cols-3 md:gap-x-8'>
        {pictured.map((person) => (
          <li key={person.id} className='group'>
            <div className='aspect-[4/5] overflow-hidden rounded-2xl'>
              <img
                src={teamPhotos[person.id]}
                alt={person.name}
                loading='lazy'
                className='zoom h-full w-full object-cover object-top'
              />
            </div>
            <h3 className='mt-4 text-xl'>{person.name}</h3>
            {person.role && <p>{person.role}</p>}
          </li>
        ))}
        {named.length > 0 && (
          <li className='md:col-span-2'>
            <ul>
              {named.map((person) => (
                <li
                  key={person.id}
                  className='border-t border-neutral-400 py-5 md:py-8'
                >
                  <h3 className='text-2xl md:text-4xl'>{person.name}</h3>
                  {person.role && <p>{person.role}</p>}
                </li>
              ))}
            </ul>
          </li>
        )}
      </ul>
    </div>
  </section>
)

export default Team
