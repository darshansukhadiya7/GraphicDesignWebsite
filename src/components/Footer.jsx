import { MapPin, MessageCircle } from 'lucide-react'
import { contactEmail, contactWhatsappUrl, navItems, services } from '../data/siteData'
import logo from '../assets/am-logo.png'

const businessAddress =
  'D-606, PNTC, Radio Mirchi Road, Prahladnagar, Ahmedabad- 380015.'
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessAddress)}`

function FacebookIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.4v3h2.8v8h3.3z" />
    </svg>
  )
}

function InstagramIcon({ size = 18, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      {...props}
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/aandmgraphicdesigners?cnvx=aWZnMGtwZHo2NHcx&utm_source=qr',
    Icon: InstagramIcon,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/14zsSsdp1DK/?mibextid=wwXIfr',
    Icon: FacebookIcon,
  },
  { label: 'WhatsApp', href: contactWhatsappUrl, Icon: MessageCircle },
  { label: 'Open location in Google Maps', href: mapUrl, Icon: MapPin },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <a href="#home" className="brand-mark brand-mark-footer" aria-label="A&M Graphic Designers home">
            <img className="brand-logo footer-brand-logo" src={logo} alt="A&M Graphic Designers" />
          </a>
          <h3 className="footer-tagline">We Design. We Print. Beyond Imagination.</h3>
          <p>
            A&amp;M Graphic Designers is a creative design and printing studio dedicated to
            transforming ideas into impactful visual experiences. From brand identities and digital
            creatives to customized printing solutions, we help businesses bring their vision to
            life.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            {navItems.map((item) => (
              <li key={item.path}>
                <a href={item.path}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Services</h4>
          <ul>
            {services.slice(0, 5).map((service) => (
              <li key={service.title}>
                <a href="#what-we-do">{service.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contact">
          <h4>GET IN TOUCH</h4>
          <strong>A&amp;M Graphic Designers</strong>
          <a className="footer-address" href={mapUrl} target="_blank" rel="noreferrer">
            {businessAddress}
          </a>
          <strong>CALL US</strong>
          <a href="tel:+918980982919">8980982919</a>
          <a href="tel:+919081982919">9081982919</a>
          <strong>EMAIL US</strong>
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <strong>Follow Us</strong>
          <div className="footer-social-links">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© A&amp;M Graphic Designers. All rights reserved.</p>
      </div>
    </footer>
  )
}
