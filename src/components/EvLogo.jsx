import { evLogo } from '../media'

// Shows the client's logo file when it exists, otherwise the name as text.
const EvLogo = ({ className = '', light = false }) =>
  evLogo ? (
    <img
      src={evLogo}
      alt='EV Corner'
      className={`h-[1.6em] w-auto rounded-lg bg-white p-2 ${className}`}
    />
  ) : (
    <span
      className={`inline-block font-extrabold leading-none tracking-tight ${className}`}
    >
      <span className={light ? 'text-lime-400' : 'text-lime-700'}>EV</span>{' '}
      <span className={light ? 'text-white' : 'text-neutral-900'}>Corner</span>
    </span>
  )

// The logo on a white plate, for use on top of photos. It slides in from the right.
export const EvPlate = ({ className = '' }) => (
  <span className={`ev-in inline-block rounded-2xl bg-white shadow-lg ${className}`}>
    <EvLogo />
  </span>
)

export default EvLogo
