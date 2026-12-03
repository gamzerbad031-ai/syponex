/**
 * Central feature flags. Financial capabilities stay disabled until regulatory
 * and commercial authorisation is secured and the NestJS backend enforces them.
 */
export const featureFlags = {
  demoMode: process.env.NEXT_PUBLIC_DEMO_MODE !== 'false',
  walletTransfers: false,
  walletWithdrawals: false,
  airtimeToCash: false,
  guestCheckout: false,
  whatsappSupport: false,
  demoRoleSwitcher: process.env.NODE_ENV !== 'production',
} as const

export type FeatureFlag = keyof typeof featureFlags
