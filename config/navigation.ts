export const serviceNav = [
  { href: '/services/data', label: 'Mobile Data', description: 'Bundles for every network' },
  { href: '/services/airtime', label: 'Airtime', description: 'Instant top-ups & gifting' },
  { href: '/services/electricity', label: 'Electricity', description: 'Prepaid tokens & postpaid bills' },
  { href: '/services/cable-tv', label: 'Cable TV', description: 'DStv, GOtv & StarTimes' },
  { href: '/services/education', label: 'Education', description: 'WAEC, NECO & JAMB PINs' },
  { href: '/services/internet', label: 'Internet', description: 'Broadband & fibre renewals' },
] as const

export const footerNav = [
  {
    title: 'Services',
    links: [
      { href: '/services/data', label: 'Mobile Data' },
      { href: '/services/airtime', label: 'Airtime' },
      { href: '/services/electricity', label: 'Electricity' },
      { href: '/services/cable-tv', label: 'Cable TV' },
      { href: '/services/education', label: 'Education PINs' },
      { href: '/services', label: 'All services' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { href: '/pricing', label: 'Pricing' },
      { href: '/business', label: 'For Business' },
      { href: '/resellers', label: 'Resellers' },
      { href: '/developers', label: 'Developers' },
      { href: '/status', label: 'Service Status' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About Syponex' },
      { href: '/contact', label: 'Contact' },
      { href: '/help', label: 'Help Centre' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/terms', label: 'Terms of Service' },
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/refund-policy', label: 'Refund Policy' },
    ],
  },
] as const
