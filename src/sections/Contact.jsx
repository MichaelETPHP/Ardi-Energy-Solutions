import { useEffect, useState } from 'react'
import { company, quoteServices } from '../content'

const API =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'http://localhost:5000' : '')

const empty = { fullName: '', email: '', phone: '', service: '', location: '', message: '' }

const fields = [
  { name: 'fullName', label: 'Full name', type: 'text', autoComplete: 'name', minLength: 2 },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', minLength: 10 },
]

const EV = 'EV charger installation'

const Contact = ({ ev = false }) => {
  const [form, setForm] = useState({ ...empty, service: ev ? EV : '' })
  const [status, setStatus] = useState('idle')

  // A "Request a quote" link can name its service with data-quote.
  useEffect(() => {
    const onClick = (e) => {
      const service = e.target.closest?.('[data-quote]')?.dataset.quote
      if (service) setForm((prev) => ({ ...prev, service }))
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()

    if (!API) {
      const body = `Name: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\nSite: ${form.location}\n\n${form.message}`
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
        `Quote request: ${form.service}`
      )}&body=${encodeURIComponent(body)}`
      setStatus('mail')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(`${API}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setForm({ ...empty, service: ev ? EV : '' })
      setStatus('sent')
    } catch (error) {
      console.error('Contact form error:', error)
      setStatus('error')
    }
  }

  return (
    <section id='contact' className='section'>
      <div className='container-custom grid gap-8 lg:grid-cols-2 lg:gap-20'>
        <div className='contents lg:block'>
          <div>
          <h2 className='section-title'>Request a quote</h2>
          <p className='section-lead'>
            Tell us which work you need and where the site is. You can also call
            or message us on Telegram.
          </p>
          </div>
          <dl className='order-3 mt-2 space-y-5 lg:mt-8'>
            <div>
              <dt className='text-sm text-neutral-600'>Mobile</dt>
              <dd>
                <a href={company.mobile.href} className='inline-block py-1.5 text-2xl font-semibold text-neutral-900 hover:text-red-600'>
                  {company.mobile.label}
                </a>
              </dd>
            </div>
            <div>
              <dt className='text-sm text-neutral-600'>Office</dt>
              <dd>
                <a href={company.phone.href} className='inline-block py-1.5 text-2xl font-semibold text-neutral-900 hover:text-red-600'>
                  {company.phone.label}
                </a>
              </dd>
            </div>
            <div>
              <dt className='text-sm text-neutral-600'>Email</dt>
              <dd>
                <a href={`mailto:${company.email}`} className='text-link inline-block break-all py-2.5'>
                  {company.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className='text-sm text-neutral-600'>Address</dt>
              <dd className='max-w-md text-neutral-900'>{company.address}</dd>
            </div>
            <div>
              <dt className='text-sm text-neutral-600'>Working hours</dt>
              <dd className='text-neutral-900'>{company.hours}</dd>
            </div>
          </dl>
        </div>

        <form
          onSubmit={onSubmit}
          className='order-2 space-y-5 self-start rounded-2xl bg-neutral-100 p-6 md:p-9'
        >
          <div>
            <label
              htmlFor='service'
              className='mb-1.5 block font-semibold text-neutral-900'
            >
              Service
            </label>
            <select
              id='service'
              name='service'
              value={form.service}
              onChange={onChange}
              required
              className='field h-[50px]'
            >
              <option value='' disabled>
                Choose a service
              </option>
              {quoteServices.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor='location'
              className='mb-1.5 block font-semibold text-neutral-900'
            >
              Site location
            </label>
            <input
              id='location'
              name='location'
              type='text'
              maxLength='200'
              value={form.location}
              onChange={onChange}
              required
              className='field'
            />
          </div>
          {fields.map(({ label, ...field }) => (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                className='mb-1.5 block font-semibold text-neutral-900'
              >
                {label}
              </label>
              <input
                {...field}
                id={field.name}
                value={form[field.name]}
                onChange={onChange}
                required
                className='field'
              />
            </div>
          ))}
          <div>
            <label
              htmlFor='message'
              className='mb-1.5 block font-semibold text-neutral-900'
            >
              Details of the work (optional)
            </label>
            <textarea
              id='message'
              name='message'
              rows='4'
              maxLength='3000'
              value={form.message}
              onChange={onChange}
              className='field'
            />
          </div>
          <button
            type='submit'
            disabled={status === 'sending'}
            className='btn btn-red w-full disabled:opacity-60'
          >
            {status === 'sending' ? 'Sending…' : 'Send quote request'}
          </button>
          <div role='status'>
            {status === 'sent' && (
              <p className='font-semibold text-green-800'>
                Your quote request is in. We will contact you by phone or email.
              </p>
            )}
            {status === 'mail' && (
              <p>
                Your email app should open with the message ready to send. If it
                does not, write to {company.email}.
              </p>
            )}
            {status === 'error' && (
              <p className='font-semibold text-red-700'>
                Your quote request was not sent. Please call {company.mobile.label} or
                email {company.email}.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact
