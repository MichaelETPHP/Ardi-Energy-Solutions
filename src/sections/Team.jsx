import { HiUser } from 'react-icons/hi2'
import { teamPhotos } from '../media'

// `id` is the photo's file name in src/assets/teams. A person without a photo
// file gets the sample picture.
const team = [
  { id: 'fiseha', name: 'Fiseha Menbere', role: 'CEO and founder' },
  { id: 'abdu', name: 'Abdu', role: 'Team Member' },
  { id: 'endalk', name: 'Endalk', role: 'Team Member' },
]

const Team = () => (
  <section id='team' className='section bg-neutral-100'>
    <div className='container-custom'>
      <h2 className='section-title'>Our team</h2>

      <ul className='mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-12 md:grid-cols-3 md:gap-x-8'>
        {team.map((person) => (
          <li key={person.id} className='group'>
            <div className='aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-200'>
              {teamPhotos[person.id] ? (
                <img
                  src={teamPhotos[person.id]}
                  alt={person.name}
                  loading='lazy'
                  className='zoom h-full w-full object-cover object-top'
                />
              ) : (
                <HiUser
                  aria-hidden='true'
                  className='h-full w-full translate-y-[12%] text-neutral-400'
                />
              )}
            </div>
            <h3 className='mt-4 text-xl'>{person.name}</h3>
            <p>{person.role}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export default Team
