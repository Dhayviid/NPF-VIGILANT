import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6'

interface ContactValues {
  firstName: string
  lastName: string
  email: string
  message: string
  privacy: boolean
}

const socialPlatforms = [
  { label: 'WhatsApp', Icon: FaWhatsapp },
  { label: 'Facebook', Icon: FaFacebookF },
  { label: 'Instagram', Icon: FaInstagram },
  { label: 'X', Icon: FaXTwitter },
  { label: 'LinkedIn', Icon: FaLinkedinIn },
  { label: 'YouTube', Icon: FaYoutube },
  { label: 'TikTok', Icon: FaTiktok },
]

export function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>()

  const submit = (_values: ContactValues) => {
    toast.success('Message prepared', {
      description: 'This frontend demo does not send your message.',
    })
    reset()
  }

  return (
    <>
      <section className="contact-intro">
        <p className="page-eyebrow">Contact us</p>
        <h1>Get in touch</h1>
        <p>We’d love to hear from you. Please fill out this form.</p>
      </section>

      <section className="contact-form-section">
        <form className="contact-form" onSubmit={handleSubmit(submit)} noValidate>
          <div className="contact-name-row">
            <label>
              <span>First name</span>
              <input
                autoComplete="given-name"
                placeholder="First name"
                {...register('firstName', { required: 'Enter your first name' })}
              />
              {errors.firstName && <small>{errors.firstName.message}</small>}
            </label>
            <label>
              <span>Last name</span>
              <input
                autoComplete="family-name"
                placeholder="Last name"
                {...register('lastName', { required: 'Enter your last name' })}
              />
              {errors.lastName && <small>{errors.lastName.message}</small>}
            </label>
          </div>

          <label>
            <span>Email</span>
            <input
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              {...register('email', {
                required: 'Enter your email',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email address',
                },
              })}
            />
            {errors.email && <small>{errors.email.message}</small>}
          </label>

          <label>
            <span>Message</span>
            <textarea
              {...register('message', { required: 'Enter a message' })}
            />
            {errors.message && <small>{errors.message.message}</small>}
          </label>

          <label className="privacy-consent">
            <input
              type="checkbox"
              {...register('privacy', {
                required: 'Please agree to the privacy policy',
              })}
            />
            <span>
              You agree to our friendly <span className="text-link">privacy policy</span>
            </span>
          </label>
          {errors.privacy && <small>{errors.privacy.message}</small>}

          <button type="submit" className="button button-primary">
            Send message
          </button>
        </form>

        <div className="contact-socials">
          <p>Connect with us on our social media platforms</p>
          <div className="social-icon-list">
            {socialPlatforms.map(({ label, Icon }) => (
              <span key={label} role="img" aria-label={label}>
                <Icon aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
