import { useState } from 'react'
import { company } from '../content'

const API =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'http://localhost:5000' : '')

const empty = { fullName: '', email: '', phone: '', message: '' }

const fields = [
  { name: 'fullName', label: 'Full name', type: 'text', autoComplete: 'name', minLength: 2 },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', minLength: 10 },
]

const Contact = () => {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle')

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()

    if (!API) {
      const body = `Name: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
        'Website enquiry'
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
      setForm(empty)
      setStatus('sent')
    } catch (error) {
      console.error('Contact form error:', error)
      setStatus('error')
    }
  }

  return (
    <section id='contact' className='section border-t border-neutral-200'>
      <div className='container-custom grid gap-12 lg:grid-cols-2 lg:gap-20'>
        <div>
          <h2 className='section-title'>Contact us</h2>
          <p className='section-lead'>
            Tell us about the site and the work you need. For a quick answer,
            call or message us on Telegram.
          </p>
          <dl className='mt-8 space-y-5'>
            <div>
              <dt className='text-sm text-neutral-600'>Mobile</dt>
              <dd>
                <a href={company.mobile.href} className='text-2xl font-bold text-neutral-900 hover:text-red-600'>
                  {company.mobile.label}
                </a>
              </dd>
            </div>
            <div>
              <dt className='text-sm text-neutral-600'>Office</dt>
              <dd>
                <a href={company.phone.href} className='text-2xl font-bold text-neutral-900 hover:text-red-600'>
                  {company.phone.label}
                </a>
              </dd>
            </div>
            <div>
              <dt className='text-sm text-neutral-600'>Email</dt>
              <dd>
                <a href={`mailto:${company.email}`} className='text-link break-all'>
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
          className='space-y-5 self-start rounded-xl bg-neutral-100 p-6 md:p-9'
        >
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
              What do you need? (optional)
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
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <div role='status'>
            {status === 'sent' && (
              <p className='font-semibold text-green-800'>
                Message sent. We will get back to you soon.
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
                Your message was not sent. Please call {company.mobile.label} or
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
