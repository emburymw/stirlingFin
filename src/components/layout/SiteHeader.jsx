import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ROUTES } from '../../lib/constants/routes.js'
import { LINKS } from '../../lib/constants/links.js'
import { ButtonLink } from '../ui/ButtonLink.jsx'

export function SiteHeader() {
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const suppressServicesOpen = useRef(false)
  const location = useLocation()

  useEffect(() => {
    setServicesOpen(false)
    setMobileMenuOpen(false)
    suppressServicesOpen.current = false
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('mobile-nav-open', mobileMenuOpen)
    return () => document.body.classList.remove('mobile-nav-open')
  }, [mobileMenuOpen])

  const openServicesMenu = () => {
    if (!suppressServicesOpen.current) {
      setServicesOpen(true)
    }
  }

  const closeServicesMenu = () => {
    setServicesOpen(false)
    suppressServicesOpen.current = true
  }

  const handleServicesMouseLeave = () => {
    setServicesOpen(false)
    suppressServicesOpen.current = false
  }

  const toggleServicesMenu = () => {
    suppressServicesOpen.current = false
    setServicesOpen((open) => !open)
  }

  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="site-header-top">
          <NavLink
            to={ROUTES.home}
            className={({ isActive }) =>
              ['site-logo', isActive && 'active'].filter(Boolean).join(' ')
            }
            end
            onClick={closeMobileMenu}
          >
            Stirling Financial
          </NavLink>

          <button
            type="button"
            className="site-nav-toggle"
            aria-expanded={mobileMenuOpen}
            aria-controls="site-main-nav"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <span className="visually-hidden">
              {mobileMenuOpen ? 'Close menu' : 'Open menu'}
            </span>
            <span className="site-nav-toggle-bar" aria-hidden="true" />
            <span className="site-nav-toggle-bar" aria-hidden="true" />
            <span className="site-nav-toggle-bar" aria-hidden="true" />
          </button>
        </div>

        <nav
          id="site-main-nav"
          className={['site-nav', mobileMenuOpen && 'is-open']
            .filter(Boolean)
            .join(' ')}
          aria-label="Main"
        >
          <ul className="site-nav-list">
            <li>
              <NavLink to={ROUTES.home} className="nav-pill" end onClick={closeMobileMenu}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to={ROUTES.about} className="nav-pill" onClick={closeMobileMenu}>
                About
              </NavLink>
            </li>
            <li
              className={['site-nav-services', servicesOpen && 'is-open']
                .filter(Boolean)
                .join(' ')}
              onMouseEnter={openServicesMenu}
              onMouseLeave={handleServicesMouseLeave}
            >
              <button
                type="button"
                className="site-nav-label site-nav-services-trigger"
                aria-expanded={servicesOpen}
                onClick={toggleServicesMenu}
              >
                Services
              </button>
              <ul className="site-nav-submenu">
                <li>
                  <NavLink
                    to={ROUTES.services.financialPlanning}
                    onClick={() => {
                      closeServicesMenu()
                      closeMobileMenu()
                    }}
                  >
                    Financial Planning
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to={ROUTES.services.investmentManagement}
                    onClick={() => {
                      closeServicesMenu()
                      closeMobileMenu()
                    }}
                  >
                    Investment Management
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to={ROUTES.services.insurance}
                    onClick={() => {
                      closeServicesMenu()
                      closeMobileMenu()
                    }}
                  >
                    Insurance
                  </NavLink>
                </li>
              </ul>
            </li>
            <li>
              <NavLink to={ROUTES.acpi} className="nav-pill" onClick={closeMobileMenu}>
                ACPI
              </NavLink>
            </li>
            <li>
              <NavLink to={ROUTES.contact} className="nav-pill" onClick={closeMobileMenu}>
                Contact
              </NavLink>
            </li>
          </ul>

          <div className="site-header-actions">
            <a
              className="site-link-external"
              href={LINKS.clientPortal}
              target="_blank"
              rel="noopener noreferrer"
            >
              Client Login
            </a>
            <ButtonLink href={LINKS.calendlyNewClient}>Book a call</ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  )
}
