import type { LegalSection } from '@/components/marketing/content-blocks'
import { siteConfig } from '@/config/site'

const { name, company, domain } = siteConfig

export const legalUpdated = '1 December 2026'

export const termsSections: LegalSection[] = [
  { id: 'acceptance', title: 'Acceptance of terms', body: [`By creating an account or using ${name}, you agree to these Terms of Service. ${name} is operated by ${company}`] },
  { id: 'accounts', title: 'Your account', body: ['You must provide accurate information and keep your password and transaction PIN confidential. You are responsible for all activity on your account.', 'We may ask you to verify your identity before enabling certain features such as withdrawals or higher limits.'] },
  { id: 'wallet', title: 'Wallet and payments', body: ['Wallet funding is processed by licensed payment partners. Your wallet balance can only be used for services on the platform and is not a bank deposit.'] },
  { id: 'services', title: 'Service delivery', body: ['Services are delivered by third-party providers such as mobile networks, electricity distribution companies and examination bodies. Delivery times may vary with provider availability.'] },
  { id: 'reversals', title: 'Failed transactions', body: ['If a provider confirms a transaction has failed, the amount is reversed to your wallet. Details are set out in our Refund Policy.'] },
  { id: 'prohibited', title: 'Prohibited use', body: ['You may not use the platform for fraud, money laundering, or any activity that breaks Nigerian law. We may suspend accounts involved in such activity.'] },
  { id: 'liability', title: 'Limitation of liability', body: [`To the extent allowed by law, ${company} is not liable for indirect losses arising from provider outages or incorrect recipient details entered by you.`] },
  { id: 'contact', title: 'Contact', body: [`Questions about these terms can be sent to legal@${domain}.`] },
]

export const privacySections: LegalSection[] = [
  { id: 'overview', title: 'Overview', body: [`This policy explains how ${company} collects and uses personal data when you use ${name}, in line with the Nigeria Data Protection Act 2023.`] },
  { id: 'collect', title: 'Data we collect', body: ['Account details such as your name, email address and phone number; transaction records; device and log information; and identity documents where verification is required.'] },
  { id: 'use', title: 'How we use your data', body: ['To deliver services, process payments, prevent fraud, provide support and, with your consent, send product updates.'] },
  { id: 'sharing', title: 'Sharing', body: ['We share only what is needed with service providers and payment partners to complete your transactions, and with authorities where the law requires it. We never sell your data.'] },
  { id: 'security', title: 'Security', body: ['Data is encrypted in transit and at rest. Card details are handled by our payment partners and never stored by us.'] },
  { id: 'rights', title: 'Your rights', body: [`You can request access to, correction of, or deletion of your data by emailing privacy@${domain}.`] },
  { id: 'retention', title: 'Retention', body: ['We keep transaction records for as long as required by financial regulations, and other data only for as long as needed.'] },
]

export const refundSections: LegalSection[] = [
  { id: 'automatic', title: 'Automatic reversals', body: ['When a provider reports a failed transaction, the full amount is returned to your wallet automatically, usually within minutes.'] },
  { id: 'pending', title: 'Pending transactions', body: ['Some transactions take longer to confirm. If a transaction remains pending for more than 24 hours, contact support and we will resolve it with the provider.'] },
  { id: 'wrong-details', title: 'Incorrect recipient details', body: ['Purchases delivered successfully to a wrong phone number, meter or smartcard entered by you cannot be reversed. Please check details before you pay.'] },
  { id: 'withdrawals', title: 'Wallet withdrawals', body: ['Verified users may withdraw unused wallet balances to a bank account in their own name. Standard transfer fees may apply.'] },
  { id: 'disputes', title: 'Raising a dispute', body: [`Open the transaction and choose Report an issue, or email support@${domain} with the transaction reference.`] },
]
