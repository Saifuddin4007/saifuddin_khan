// app/contact/page.tsx
import type { IconType } from 'react-icons'
import { FaEnvelope, FaPhoneAlt, FaLinkedinIn, FaTwitter } from 'react-icons/fa'

type ContactItem = {
  label: string
  value: string // text the visitor sees
  href: string
  icon: IconType
  external?: boolean // open in a new tab
}

const contacts: ContactItem[] = [
  {
    label: 'Email',
    value: 'iamsaif.khan404@gmail.com',
    href: 'mailto:you@example.com',
    icon: FaEnvelope,
  },
  {
    label: 'Phone',
    value: '+91 9348541252',
    href: '+91 9348541252',
    icon: FaPhoneAlt,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/saifuddinkhan',
    href: 'https://linkedin.com/in/saifuddinkhan/',
    icon: FaLinkedinIn,
    external: true,
  },
  {
    label: 'Twitter',
    value: '@yourhandle',
    href: 'https://x.com/Saifuddin_K07',
    icon: FaTwitter,
    external: true,
  },
]

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8 py-12">
      <h1 className="text-3xl font-extrabold">Get in touch</h1>

      <ul className="mt-10 space-y-6">
        {contacts.map(({ label, value, href, icon: Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external && {
                target: '_blank',
                rel: 'noopener noreferrer',
              })}
              className="group inline-flex items-center gap-4"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-base-200 text-lg text-primary transition-colors group-hover:bg-primary group-hover:text-primary-content">
                <Icon />
              </span>

              <span>
                <span className="block text-xs uppercase tracking-wide opacity-60">
                  {label}
                </span>
                <span className="block font-medium transition-colors group-hover:text-primary">
                  {value}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}