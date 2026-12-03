export const siteConfig = {
  name: 'Syponex',
  company: 'Kabyte Technologies Ltd.',
  url: 'https://syponex.com.ng',
  domain: 'syponex.com.ng',
  tagline: 'Powering Your Everyday Digital Life.',
  secondaryTagline: 'Connect. Subscribe. Pay. Grow.',
  description:
    'Syponex is a Nigerian digital payments, subscriptions and API infrastructure platform for affordable data, airtime, electricity, cable TV and education services. A product of Kabyte Technologies Ltd.',
  country: 'Nigeria',
  currency: 'NGN',
  locale: 'en-NG',
  support: {
    phoneLocal: '07041878204',
    phoneInternational: '+2347041878204',
    phoneHref: 'tel:+2347041878204',
    /** Only enable once the number is confirmed to support WhatsApp. */
    whatsappEnabled: false,
    whatsappHref: 'https://wa.me/2347041878204',
  },
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://api.syponex.com.ng/v1',
    developerPortal: 'https://developers.syponex.com.ng',
  },
  /** Social accounts stay empty until official URLs are provided. */
  social: [] as { label: string; href: string }[],
  subdomains: {
    app: 'app.syponex.com.ng',
    api: 'api.syponex.com.ng',
    admin: 'admin.syponex.com.ng',
    developers: 'developers.syponex.com.ng',
    docs: 'docs.syponex.com.ng',
    status: 'status.syponex.com.ng',
    support: 'support.syponex.com.ng',
    sandbox: 'sandbox.syponex.com.ng',
  },
} as const

export type SiteConfig = typeof siteConfig
