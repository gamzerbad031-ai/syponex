import type { NetworkId, ServiceCategory, ServiceCategorySlug } from '@/types'

export const serviceCategories: ServiceCategory[] = [
  {
    slug: 'data',
    name: 'Mobile Data',
    shortDescription: 'Daily, weekly and monthly bundles on MTN, Airtel, Glo and T2.',
    description:
      'Compare affordable data bundles across every major Nigerian network, filter by validity and value per gigabyte, and buy for yourself or anyone else.',
    availability: 'available',
    features: ['Price-per-GB comparison', 'SME & gifting plans', 'Saved beneficiaries', 'Scheduled renewals'],
  },
  {
    slug: 'airtime',
    name: 'Airtime',
    shortDescription: 'Instant top-ups, gifting and bulk distribution.',
    description:
      'Recharge any Nigerian line in seconds, send airtime as a gift, or distribute bulk airtime across your team with a single upload.',
    availability: 'available',
    features: ['Instant recharge', 'Airtime gifting', 'Bulk purchase', 'Cashback on eligible top-ups'],
  },
  {
    slug: 'electricity',
    name: 'Electricity',
    shortDescription: 'Prepaid tokens and postpaid bills for every DisCo.',
    description:
      'Verify your meter, confirm the customer name and receive your prepaid token instantly — or settle postpaid bills without queues.',
    availability: 'available',
    features: ['Meter verification', 'Instant token display', 'Saved meters', 'Bill reminders'],
  },
  {
    slug: 'cable-tv',
    name: 'Cable TV',
    shortDescription: 'Renew DStv, GOtv and StarTimes in a few taps.',
    description:
      'Verify your smartcard or IUC number, compare packages side by side and set renewals to run automatically before your subscription lapses.',
    availability: 'available',
    features: ['IUC verification', 'Package comparison', 'Auto-renewal', 'Upgrade where supported'],
  },
  {
    slug: 'education',
    name: 'Education',
    shortDescription: 'WAEC, NECO, JAMB and NABTEB PINs and ePINs.',
    description:
      'Purchase result checker PINs, registration ePINs and other examination products with candidate verification and secure voucher delivery.',
    availability: 'available',
    features: ['Result checker PINs', 'UTME & DE ePINs', 'Quantity purchase', 'Secure voucher display'],
  },
  {
    slug: 'internet',
    name: 'Internet & Broadband',
    shortDescription: 'Smile, Spectranet, fibre and router renewals.',
    description:
      'Renew home and office broadband with authorised internet service providers from the same wallet you use for everything else.',
    availability: 'coming-soon',
    features: ['Smile & Spectranet', 'Fibre renewals', 'Router data', 'Renewal reminders'],
  },
  {
    slug: 'other',
    name: 'More Services',
    shortDescription: 'Bulk SMS, vouchers, gift cards and more.',
    description:
      'A growing catalogue of digital services including bulk SMS, gift cards, software subscriptions, domain renewals and government payments.',
    availability: 'coming-soon',
    features: ['Bulk SMS', 'Gift cards & vouchers', 'Software subscriptions', 'Government payments'],
  },
]

export function getServiceCategory(slug: string): ServiceCategory | undefined {
  return serviceCategories.find((category) => category.slug === slug)
}

export const serviceSlugs: ServiceCategorySlug[] = serviceCategories.map((c) => c.slug)

export const networks: { id: NetworkId; name: string; note?: string }[] = [
  { id: 'mtn', name: 'MTN' },
  { id: 'airtel', name: 'Airtel' },
  { id: 'glo', name: 'Glo' },
  { id: 't2', name: 'T2', note: 'formerly 9mobile' },
]

export const availabilityLabel: Record<ServiceCategory['availability'], string> = {
  available: 'Available',
  'coming-soon': 'Coming Soon',
  maintenance: 'Under Maintenance',
  unavailable: 'Temporarily Unavailable',
}

export const additionalServices: { name: string; availability: ServiceCategory['availability'] }[] = [
  { name: 'Bulk SMS', availability: 'coming-soon' },
  { name: 'Digital vouchers', availability: 'coming-soon' },
  { name: 'Gift cards', availability: 'coming-soon' },
  { name: 'Software subscriptions', availability: 'coming-soon' },
  { name: 'Gaming credits', availability: 'coming-soon' },
  { name: 'Domain & hosting renewals', availability: 'coming-soon' },
  { name: 'Government payments', availability: 'coming-soon' },
  { name: 'Transport & tickets', availability: 'coming-soon' },
  { name: 'Insurance payments', availability: 'coming-soon' },
  { name: 'Water & waste bills', availability: 'coming-soon' },
]
