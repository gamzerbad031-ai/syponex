export type TxnStatus = 'successful' | 'pending' | 'failed' | 'reversed'

export interface AccountTransaction {
  id: string
  service: 'data' | 'airtime' | 'electricity' | 'cable-tv' | 'education' | 'wallet'
  title: string
  recipient: string
  amount: number
  direction: 'debit' | 'credit'
  status: TxnStatus
  date: string
}

export const accountUser = {
  firstName: 'Adaeze',
  lastName: 'Okafor',
  email: 'adaeze.okafor@gmail.com',
  phone: '0803 412 7781',
  tier: 'Personal',
  referralCode: 'SYP-ADA24',
}

export const accountWallet = {
  balance: 24750,
  cashback: 1320,
  bankName: 'Wema Bank',
  accountNumber: '7810 442 019',
  accountName: 'Syponex / Adaeze Okafor',
}

export const accountTransactions: AccountTransaction[] = [
  { id: 'TXN-90412', service: 'data', title: 'MTN 10GB · 30 days', recipient: '0803 412 7781', amount: 3500, direction: 'debit', status: 'successful', date: '2026-12-03T09:14:00' },
  { id: 'TXN-90398', service: 'electricity', title: 'Ikeja Electric prepaid', recipient: 'Meter 4502 1189 330', amount: 10000, direction: 'debit', status: 'successful', date: '2026-12-02T19:40:00' },
  { id: 'TXN-90371', service: 'wallet', title: 'Wallet funding', recipient: 'Bank transfer', amount: 30000, direction: 'credit', status: 'successful', date: '2026-12-02T18:02:00' },
  { id: 'TXN-90355', service: 'airtime', title: 'Airtel airtime', recipient: '0802 667 1034', amount: 1000, direction: 'debit', status: 'pending', date: '2026-12-02T12:21:00' },
  { id: 'TXN-90320', service: 'cable-tv', title: 'GOtv Supa', recipient: 'IUC 2019 4471 82', amount: 11400, direction: 'debit', status: 'successful', date: '2026-12-01T08:55:00' },
  { id: 'TXN-90288', service: 'data', title: 'Glo 2.5GB · 2 days', recipient: '0805 112 9087', amount: 750, direction: 'debit', status: 'reversed', date: '2026-11-30T21:10:00' },
  { id: 'TXN-90241', service: 'education', title: 'WAEC Result Checker', recipient: '1 PIN', amount: 3900, direction: 'debit', status: 'successful', date: '2026-11-29T10:03:00' },
  { id: 'TXN-90207', service: 'airtime', title: 'MTN airtime', recipient: '0803 412 7781', amount: 500, direction: 'debit', status: 'failed', date: '2026-11-28T16:47:00' },
  { id: 'TXN-90190', service: 'wallet', title: 'Cashback reward', recipient: 'Rewards', amount: 320, direction: 'credit', status: 'successful', date: '2026-11-28T07:30:00' },
]

export const accountBeneficiaries = [
  { name: 'Me', detail: 'MTN · 0803 412 7781' },
  { name: 'Mum', detail: 'Airtel · 0802 667 1034' },
  { name: 'Home meter', detail: 'Ikeja Electric · 4502 1189 330' },
  { name: 'Living room TV', detail: 'GOtv · 2019 4471 82' },
]

export const monthlySpend = [
  { month: 'Jul', amount: 18200 },
  { month: 'Aug', amount: 22400 },
  { month: 'Sep', amount: 19800 },
  { month: 'Oct', amount: 27100 },
  { month: 'Nov', amount: 24600 },
  { month: 'Dec', amount: 15650 },
]
