// Studio-wide constants: contact, store developer pages, social profiles.
// Change links here — every page reads them from this file.

export const EMAIL = 'info@houneteam.com'
export const MAILTO = `mailto:${EMAIL}`

export const PLAY_DEV_URL = 'https://play.google.com/store/apps/dev?id=9215006691592135818'
export const LINKEDIN_URL = 'https://www.linkedin.com/company/houneteam/'

// Contact form backend (Web3Forms). This is a PUBLIC key by design: it only lets a browser
// submit to our form, which always delivers to the inbox set in the Web3Forms dashboard.
// Spam protection: hCaptcha (enable in app.web3forms.com) + the `botcheck` honeypot.
// If it ever gets abused, regenerate it in the dashboard and replace it here.
export const WEB3FORMS_ACCESS_KEY = '571992b1-1423-4bf7-8d85-33605a209f2a'
// Web3Forms' shared hCaptcha sitekey for free plans (docs.web3forms.com, hCaptcha page)
export const WEB3FORMS_HCAPTCHA_SITEKEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2'

export const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: LINKEDIN_URL },
  { id: 'googleplay', label: 'Google Play', href: PLAY_DEV_URL },
] as const

// 会社概要 / company profile shown on /about#company.
// Leave a field as null to hide its row. Fill in only verified, registered data.
export const COMPANY = {
  // 屋号 exactly as registered with TSR / 開業届 (with the space). The brand elsewhere is written HouneTeam.
  name: 'Houne Team',
  // Sole proprietorship (個人事業主). Localized text: `company.form.value`, representative: `company.rep.value`
  legalForm: 'sole-proprietorship' as string | null,
  representative: 'Daniil Tulin' as string | null,
  address: null as string | null, // full address if published; otherwise the page shows `company.location` (Hyogo, Japan)
  founded: null as string | null, // e.g. 2025-04
}
