export type AccountRole = 'personal' | 'premium' | 'reseller' | 'business' | 'developer' | 'staff' | 'admin'

export type ServiceAvailability = 'available' | 'coming-soon' | 'maintenance' | 'unavailable'

export type ProviderHealthState = 'operational' | 'degraded' | 'maintenance' | 'unavailable'

export type TransactionStatus =
  | 'initiated'
  | 'processing'
  | 'pending'
  | 'successful'
  | 'failed'
  | 'reversed'
  | 'refunded'
  | 'cancelled'
  | 'under-investigation'

export type ServiceCategorySlug =
  | 'data'
  | 'airtime'
  | 'electricity'
  | 'cable-tv'
  | 'education'
  | 'internet'
  | 'other'

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  role: AccountRole
  verified: boolean
}

export interface Wallet {
  id: string
  currency: 'NGN'
  availableBalance: number
  pendingBalance: number
  cashbackBalance: number
  isDemo: true
}

export interface ServiceProvider {
  id: string
  name: string
  shortName: string
  category: ServiceCategorySlug
  availability: ServiceAvailability
}

export interface ServiceCategory {
  slug: ServiceCategorySlug
  name: string
  shortDescription: string
  description: string
  availability: ServiceAvailability
  features: string[]
}

export type DataPlanCategory =
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'long-validity'
  | 'sme'
  | 'corporate-gifting'
  | 'direct-gifting'
  | 'broadband'

export type NetworkId = 'mtn' | 'airtel' | 'glo' | 't2'

export interface DataPlan {
  id: string
  network: NetworkId
  category: DataPlanCategory
  volumeMb: number
  validityDays: number
  price: number
  referencePrice?: number
  restrictions?: string
  availability: ServiceAvailability
}

export interface ElectricityProvider extends ServiceProvider {
  region: string
  supportsPrepaid: boolean
  supportsPostpaid: boolean
}

export interface CablePackage {
  id: string
  provider: 'dstv' | 'gotv' | 'startimes'
  name: string
  price: number
  channelsNote: string
}

export interface EducationProduct {
  id: string
  body: 'WAEC' | 'NECO' | 'JAMB' | 'NABTEB'
  name: string
  description: string
  price: number
  availability: ServiceAvailability
  requiresProfileVerification: boolean
}

export interface Transaction {
  reference: string
  service: ServiceCategorySlug
  provider: string
  product: string
  amount: number
  status: TransactionStatus
  createdAt: string
  isDemo: true
}

export interface Beneficiary {
  id: string
  label: string
  value: string
  service: ServiceCategorySlug
}

export interface Subscription {
  id: string
  service: ServiceCategorySlug
  product: string
  frequency: 'daily' | 'weekly' | 'monthly'
  nextRunAt: string
  amount: number
  paused: boolean
}

export interface Reward {
  id: string
  label: string
  points: number
  earnedAt: string
}

export interface Referral {
  code: string
  link: string
  earnings: number
  referredCount: number
}

export interface APIKey {
  id: string
  label: string
  environment: 'sandbox' | 'production'
  maskedKey: string
  scopes: string[]
  createdAt: string
}

export interface Webhook {
  id: string
  url: string
  events: string[]
  active: boolean
}

export interface SupportTicket {
  id: string
  subject: string
  category: string
  status: 'open' | 'pending' | 'resolved' | 'closed'
  transactionReference?: string
}

export interface PricingRule {
  id: string
  productId: string
  tier: AccountRole
  markupType: 'fixed' | 'percentage'
  markupValue: number
  minimumMargin: number
}

export interface ProviderHealth {
  id: string
  name: string
  group: string
  state: ProviderHealthState
  note?: string
}
