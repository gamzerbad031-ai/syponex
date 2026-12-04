export function FundWallet() {
  return (
    <section aria-labelledby="fund" className="flex flex-col gap-5 rounded-2xl border bg-card p-6">
      <h2 id="fund" className="font-heading text-lg font-semibold">Fund wallet</h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Wallet funding is currently unavailable. Your bank transfer details will appear here once funding is enabled.
      </p>
    </section>
  )
}
