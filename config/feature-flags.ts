/**
 * Central feature flags. Financial capabilities stay disabled until regulatory
 * and commercial authorisation is secured and the NestJS backend enforces them.
 */
export const featureFlags = {
  walletTransfers: false,
  walletWithdrawals: false,
  airtimeToCash: false,
  guestCheckout: false,
  whatsappSupport: false,
} as const

export type FeatureFlag = keyof typeof featureFlags
