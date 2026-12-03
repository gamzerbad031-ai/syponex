/**
 * DEMONSTRATION DATA ONLY.
 * Every price, plan and provider status in this file is illustrative and must be
 * replaced by responses from https://api.syponex.com.ng/v1 once the backend is live.
 */
import type {
  CablePackage,
  DataPlan,
  EducationProduct,
  ElectricityProvider,
  NetworkId,
  ProviderHealth,
} from '@/types'

export const MOCK_NOTICE = 'Illustrative demo prices. Final prices are confirmed at checkout.'

type PlanSeed = [NetworkId, DataPlan['category'], number, number, number, number?]

const planSeeds: PlanSeed[] = [
  ['mtn', 'daily', 1024, 1, 350, 400],
  ['mtn', 'weekly', 3072, 7, 950, 1000],
  ['mtn', 'monthly', 10240, 30, 3900, 4500],
  ['mtn', 'monthly', 20480, 30, 6900, 7500],
  ['mtn', 'sme', 2048, 30, 1150],
  ['mtn', 'long-validity', 76800, 90, 19500, 22000],
  ['airtel', 'daily', 1536, 2, 480, 500],
  ['airtel', 'weekly', 6144, 7, 2350, 2500],
  ['airtel', 'monthly', 10240, 30, 3850, 4000],
  ['airtel', 'corporate-gifting', 5120, 30, 2400],
  ['airtel', 'monthly', 25600, 30, 7800, 8000],
  ['glo', 'daily', 1024, 1, 290, 300],
  ['glo', 'weekly', 2560, 7, 740, 750],
  ['glo', 'monthly', 10752, 30, 2900, 3000],
  ['glo', 'monthly', 24576, 30, 5800, 6000],
  ['glo', 'corporate-gifting', 3072, 30, 1250],
  ['t2', 'daily', 650, 1, 190, 200],
  ['t2', 'weekly', 2048, 7, 760, 800],
  ['t2', 'monthly', 4608, 30, 1950, 2000],
  ['t2', 'monthly', 11264, 30, 3950, 4000],
  ['t2', 'broadband', 40960, 30, 9800, 10000],
]

export const mockDataPlans: DataPlan[] = planSeeds.map(
  ([network, category, volumeMb, validityDays, price, referencePrice], index) => ({
    id: `${network}-${category}-${index}`,
    network,
    category,
    volumeMb,
    validityDays,
    price,
    referencePrice,
    restrictions: category === 'sme' ? 'Not eligible for USSD balance transfer' : undefined,
    availability: 'available',
  }),
)

export const mockAirtimeAmounts = [100, 200, 500, 1000, 2000, 5000]

export const mockElectricityProviders: ElectricityProvider[] = [
  ['aedc', 'Abuja Electricity Distribution Company', 'AEDC', 'FCT, Niger, Kogi, Nasarawa'],
  ['kaedco', 'Kaduna Electric', 'KAEDCO', 'Kaduna, Kebbi, Sokoto, Zamfara'],
  ['kedco', 'Kano Electricity Distribution Company', 'KEDCO', 'Kano, Jigawa, Katsina'],
  ['ie', 'Ikeja Electric', 'IE', 'Lagos (North)'],
  ['ekedc', 'Eko Electricity Distribution Company', 'EKEDC', 'Lagos (South)'],
  ['ibedc', 'Ibadan Electricity Distribution Company', 'IBEDC', 'Oyo, Ogun, Osun, Kwara'],
  ['jed', 'Jos Electricity Distribution Company', 'JED', 'Plateau, Bauchi, Benue, Gombe'],
  ['phed', 'Port Harcourt Electricity Distribution Company', 'PHED', 'Rivers, Bayelsa, Cross River, Akwa Ibom'],
  ['bedc', 'Benin Electricity Distribution Company', 'BEDC', 'Edo, Delta, Ondo, Ekiti'],
  ['eedc', 'Enugu Electricity Distribution Company', 'EEDC', 'Enugu, Abia, Anambra, Ebonyi, Imo'],
  ['yedc', 'Yola Electricity Distribution Company', 'YEDC', 'Adamawa, Borno, Taraba, Yobe'],
].map(([id, name, shortName, region]) => ({
  id,
  name,
  shortName,
  region,
  category: 'electricity' as const,
  availability: 'available' as const,
  supportsPrepaid: true,
  supportsPostpaid: true,
}))

export const mockCablePackages: CablePackage[] = [
  { id: 'dstv-padi', provider: 'dstv', name: 'DStv Padi', price: 4400, channelsNote: 'Entry bouquet' },
  { id: 'dstv-yanga', provider: 'dstv', name: 'DStv Yanga', price: 6000, channelsNote: 'Family favourites' },
  { id: 'dstv-confam', provider: 'dstv', name: 'DStv Confam', price: 11000, channelsNote: 'Sports & movies' },
  { id: 'dstv-compact', provider: 'dstv', name: 'DStv Compact', price: 19000, channelsNote: 'Premium sports' },
  { id: 'gotv-smallie', provider: 'gotv', name: 'GOtv Smallie', price: 1900, channelsNote: 'Entry bouquet' },
  { id: 'gotv-jinja', provider: 'gotv', name: 'GOtv Jinja', price: 3900, channelsNote: 'Family favourites' },
  { id: 'gotv-jolli', provider: 'gotv', name: 'GOtv Jolli', price: 5800, channelsNote: 'Sports & movies' },
  { id: 'gotv-max', provider: 'gotv', name: 'GOtv Max', price: 8500, channelsNote: 'Full experience' },
  { id: 'star-nova', provider: 'startimes', name: 'StarTimes Nova', price: 1900, channelsNote: 'Entry bouquet' },
  { id: 'star-basic', provider: 'startimes', name: 'StarTimes Basic', price: 3700, channelsNote: 'Local & news' },
  { id: 'star-classic', provider: 'startimes', name: 'StarTimes Classic', price: 5500, channelsNote: 'Movies & sports' },
]

export const cableProviders = [
  { id: 'dstv', name: 'DStv' },
  { id: 'gotv', name: 'GOtv' },
  { id: 'startimes', name: 'StarTimes' },
] as const

export const mockEducationProducts: EducationProduct[] = [
  {
    id: 'waec-checker',
    body: 'WAEC',
    name: 'Result Checker PIN',
    description: 'Check WASSCE results online.',
    price: 3900,
    availability: 'available',
    requiresProfileVerification: false,
  },
  {
    id: 'neco-token',
    body: 'NECO',
    name: 'Result Checker Token',
    description: 'Access SSCE internal and external results.',
    price: 1450,
    availability: 'available',
    requiresProfileVerification: false,
  },
  {
    id: 'jamb-utme',
    body: 'JAMB',
    name: 'UTME Registration ePIN',
    description: 'Register for the Unified Tertiary Matriculation Examination.',
    price: 7700,
    availability: 'available',
    requiresProfileVerification: true,
  },
  {
    id: 'jamb-de',
    body: 'JAMB',
    name: 'Direct Entry ePIN',
    description: 'Register for Direct Entry admission.',
    price: 7700,
    availability: 'available',
    requiresProfileVerification: true,
  },
  {
    id: 'nabteb-checker',
    body: 'NABTEB',
    name: 'Result Checker',
    description: 'Check NABTEB examination results.',
    price: 1100,
    availability: 'coming-soon',
    requiresProfileVerification: false,
  },
]

export const mockProviderHealth: ProviderHealth[] = [
  { id: 'mtn-data', name: 'MTN Data', group: 'Mobile data', state: 'operational' },
  { id: 'airtel-data', name: 'Airtel Data', group: 'Mobile data', state: 'operational' },
  { id: 'glo-data', name: 'Glo Data', group: 'Mobile data', state: 'degraded', note: 'Slower delivery on SME plans' },
  { id: 't2-data', name: 'T2 Data', group: 'Mobile data', state: 'operational' },
  { id: 'airtime', name: 'Airtime (all networks)', group: 'Airtime', state: 'operational' },
  { id: 'prepaid', name: 'Prepaid electricity', group: 'Electricity', state: 'operational' },
  { id: 'postpaid', name: 'Postpaid electricity', group: 'Electricity', state: 'operational' },
  { id: 'dstv', name: 'DStv', group: 'Cable TV', state: 'operational' },
  { id: 'gotv', name: 'GOtv', group: 'Cable TV', state: 'operational' },
  { id: 'startimes', name: 'StarTimes', group: 'Cable TV', state: 'maintenance', note: 'Scheduled maintenance window' },
  { id: 'waec', name: 'WAEC', group: 'Education', state: 'operational' },
  { id: 'neco', name: 'NECO', group: 'Education', state: 'operational' },
  { id: 'jamb', name: 'JAMB', group: 'Education', state: 'operational' },
  { id: 'nabteb', name: 'NABTEB', group: 'Education', state: 'unavailable', note: 'Not yet launched' },
  { id: 'wallet-funding', name: 'Wallet funding', group: 'Payments', state: 'operational' },
  { id: 'public-api', name: 'Public API (proposed)', group: 'Developers', state: 'maintenance', note: 'In development' },
]

export const mockIncidents = [
  {
    id: 'inc-3',
    title: 'Delayed Glo SME data delivery',
    state: 'degraded' as const,
    date: '2026-12-02',
    summary: 'Some Glo SME plans are delivering slower than usual. Pending transactions are being monitored.',
  },
  {
    id: 'inc-2',
    title: 'StarTimes scheduled maintenance',
    state: 'maintenance' as const,
    date: '2026-12-01',
    summary: 'StarTimes renewals are paused during a planned provider maintenance window.',
  },
  {
    id: 'inc-1',
    title: 'Resolved: Intermittent prepaid token generation',
    state: 'operational' as const,
    date: '2026-11-27',
    summary: 'Token generation for two DisCos was intermittent for 40 minutes. All affected payments were completed.',
  },
]
