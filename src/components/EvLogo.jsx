import logo from '../assets/ev-corner/logo.webp'

// Sized with a text class. The file has a white background, so keep it on white.
const EvLogo = ({ className = '' }) => (
  <img
    src={logo}
    alt='EV Corner'
    width='900'
    height='225'
    className={`h-[1.8em] w-auto max-w-none ${className}`}
  />
)

// The logo on a white plate, for use on top of photos. It slides in from the right.
export const EvPlate = ({ className = '' }) => (
  <span className={`ev-in inline-block rounded-2xl bg-white shadow-lg ${className}`}>
    <EvLogo />
  </span>
)

export default EvLogo
