import { useState } from 'react'
import { LuMenu, LuX } from 'react-icons/lu'
import { NavLink, Link } from 'react-router-dom'
import logo from '../../assets/images/v-logo.svg'

const links = [
  { label: 'Home', to: '/' },
  { label: 'How it Work', to: '/how-it-works' },
  { label: 'Quick report', to: '/quick-report' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Blog', to: '/blog' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="site-header">
      <div className="section-shell site-header-inner">
        <Link to="/" className="brand" aria-label="NPFVigilant home" onClick={close}>
          <img src={logo} alt="" className="brand-mark" />
          <span>NPFVigilant</span>
        </Link>

        <button
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="main-navigation"
          className="menu-toggle"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
        </button>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`main-navigation${open ? ' is-open' : ''}`}
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={close}
              end={link.to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
