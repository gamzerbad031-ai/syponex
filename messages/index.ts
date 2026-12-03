export const locales = [
  { code: 'en', label: 'English', ready: true },
  { code: 'ha', label: 'Hausa', ready: true },
  { code: 'yo', label: 'Yorùbá', ready: false },
  { code: 'ig', label: 'Igbo', ready: false },
  { code: 'pcm', label: 'Nigerian Pidgin', ready: false },
] as const

export type LocaleCode = (typeof locales)[number]['code']

const en = {
  'nav.services': 'Services',
  'nav.pricing': 'Pricing',
  'nav.business': 'Business',
  'nav.developers': 'Developers',
  'nav.resellers': 'Resellers',
  'nav.support': 'Support',
  'nav.signIn': 'Sign In',
  'nav.createAccount': 'Create Account',
  'hero.eyebrow': 'Nigeria’s digital services platform',
  'hero.title': 'Powering Your Everyday Digital Life.',
  'hero.subtitle':
    'Buy affordable data, airtime, electricity tokens, cable TV subscriptions and education PINs through one fast, secure and reliable platform.',
  'hero.primary': 'Create Free Account',
  'hero.secondary': 'Explore Services',
}

type Messages = Record<keyof typeof en, string>

const ha: Messages = {
  'nav.services': 'Ayyuka',
  'nav.pricing': 'Farashi',
  'nav.business': 'Kasuwanci',
  'nav.developers': 'Masu Haɓakawa',
  'nav.resellers': 'Dillalai',
  'nav.support': 'Taimako',
  'nav.signIn': 'Shiga',
  'nav.createAccount': 'Buɗe Asusu',
  'hero.eyebrow': 'Dandalin ayyukan dijital na Najeriya',
  'hero.title': 'Muna Ƙarfafa Rayuwarka ta Dijital ta Yau da Kullum.',
  'hero.subtitle':
    'Sayi data, katin waya, tokin wutar lantarki, biyan kuɗin talabijin da PIN na jarrabawa cikin sauƙi, sauri da tsaro a wuri ɗaya.',
  'hero.primary': 'Buɗe Asusu Kyauta',
  'hero.secondary': 'Duba Ayyuka',
}

export const messages: Record<LocaleCode, Messages> = { en, ha, yo: en, ig: en, pcm: en }
export type MessageKey = keyof Messages
