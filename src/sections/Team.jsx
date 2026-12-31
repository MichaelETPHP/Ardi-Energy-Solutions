import { teamPhotos } from '../media'

// `id` is the photo's file name in src/assets/teams. Add a role when known.
const team = [
  { id: 'fiseha', name: 'Fiseha Menbere', role: 'CEO and founder' },
  { id: 'abdu', name: 'Abdu' },
  { id: 'endalk', name: 'Endalk' },
]

const Team = () => (
  <section id='team' className='section'>
    <div className='container-custom'>
      <h2 className='section-title'>Our team</h2>
      <p className='section-lead'>The people behind Ardi Energy Solutions.</p>

      <ul className='mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-6'>
        {team.map((person) => (
          <li key={person.id}>
            <div className='aspect-[4/5] overflow-hidden rounded-xl bg-neutral-200'>
              {teamPhotos[person.id] ? (
                <img
                  src={teamPhotos[person.id]}
                  alt={person.name}
                  loading='lazy'
                  className='h-full w-full object-cover object-top'
                />
              ) : (
                <div
                  aria-hidden='true'
                  className='grid h-full place-items-center text-8xl font-bold text-neutral-400'
                >
                  {person.name[0]}
                </div>
              )}
            </div>
            <h3 className='mt-4 text-xl'>{person.name}</h3>
            {person.role && <p>{person.role}</p>}
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export default Team
