const nairaFormatter = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
})

export function formatNaira(amount: number): string {
  return nairaFormatter.format(amount).replace('NGN', '₦').trim()
}

export function formatDataVolume(volumeMb: number): string {
  if (volumeMb >= 1024) {
    const gb = volumeMb / 1024
    return `${Number.isInteger(gb) ? gb : gb.toFixed(1)}GB`
  }
  return `${volumeMb}MB`
}

export function formatValidity(days: number): string {
  if (days === 1) return '1 day'
  if (days < 7) return `${days} days`
  if (days === 7) return '7 days'
  if (days === 30) return '30 days'
  return `${days} days`
}

export function pricePerGb(price: number, volumeMb: number): number {
  if (volumeMb <= 0) return 0
  return Math.round(price / (volumeMb / 1024))
}

/** Formats a Nigerian phone number as 0704 187 8204. */
export function formatNigerianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  const local = digits.startsWith('234') ? `0${digits.slice(3)}` : digits
  if (local.length !== 11) return raw
  return `${local.slice(0, 4)} ${local.slice(4, 7)} ${local.slice(7)}`
}

export function isValidNigerianPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '')
  const local = digits.startsWith('234') ? `0${digits.slice(3)}` : digits
  return /^0[789][01]\d{8}$/.test(local)
}

export function maskSecret(value: string, visible = 4): string {
  if (value.length <= visible) return '•'.repeat(value.length)
  return `${'•'.repeat(Math.max(4, value.length - visible))}${value.slice(-visible)}`
}
