import { siteConfig } from '@/config/site'

export const apiEndpoints = {
  services: '/services',
  servicesStatus: '/services/status',
  networks: '/networks',
  dataPlans: '/data/plans',
  dataPurchase: '/data/purchase',
  airtimePurchase: '/airtime/purchase',
  electricityVerify: '/electricity/verify',
  electricityPurchase: '/electricity/purchase',
  cableVerify: '/cable/verify',
  cablePurchase: '/cable/purchase',
  educationProducts: '/education/products',
  educationPurchase: '/education/purchase',
  walletBalance: '/wallet/balance',
  transactions: '/transactions',
  transaction: (reference: string) => `/transactions/${encodeURIComponent(reference)}`,
} as const

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code?: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown
  idempotencyKey?: string
}

/**
 * Centralised client for the independent Syponex NestJS backend.
 * Not used for any financial operation during the frontend demo stage.
 */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, idempotencyKey, headers, ...rest } = options
  const response = await fetch(`${siteConfig.api.baseUrl}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  if (!response.ok) {
    let code: string | undefined
    let message = response.statusText
    try {
      const payload = (await response.json()) as { message?: string; code?: string }
      message = payload.message ?? message
      code = payload.code
    } catch {
      // Non-JSON error bodies fall back to the HTTP status text.
    }
    throw new ApiError(message, response.status, code)
  }

  return (await response.json()) as T
}
