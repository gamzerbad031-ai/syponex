import { featureFlags } from '@/config/feature-flags'

export function DemoBanner() {
  if (!featureFlags.demoMode) return null
  return (
    <div className="bg-brand-midnight px-4 py-2 text-center text-xs leading-relaxed text-[#cfd8de]">
      <span className="font-semibold text-brand-green">Preview build.</span> Prices, balances and transactions shown
      are demonstration data. No real payments are processed.
    </div>
  )
}
