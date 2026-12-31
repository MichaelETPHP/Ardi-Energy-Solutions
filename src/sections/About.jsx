import logo from '../assets/brand/ardi-logo.webp'
import { company } from '../content'

const About = () => (
  <section id='about' className='section'>
    <div className='container-custom grid items-center gap-12 md:grid-cols-2 lg:gap-20'>
      <img
        src={logo}
        alt='Ardi Energy Solutions logo'
        width='659'
        height='282'
        className='w-full max-w-xl'
      />
      <div>
        <h2 className='section-title'>
          An electromechanical contractor and supplier in Addis Ababa
        </h2>
        <p lang='am' className='mt-3 text-lg font-semibold text-red-600'>
          {company.nameAm}
        </p>
        <p className='mt-5 text-lg leading-relaxed'>
          Ardi Energy Solutions was established by Fiseha Menbere, who
          previously worked for ETDE, a French company known for quality work
          since its introduction in 2009/10. There he gained experience and
          training in electrical power distribution and transmission alongside
          French and other international professionals.
        </p>
        <p className='mt-4 text-lg leading-relaxed'>
          Today the company builds MV and LV distribution systems, supplies
          electrical equipment, and installs EV charging through EV Corner.
        </p>
        <a href='#team' className='text-link mt-6 inline-block py-2'>
          Meet the team
        </a>
      </div>
    </div>
  </section>
)

export default About
