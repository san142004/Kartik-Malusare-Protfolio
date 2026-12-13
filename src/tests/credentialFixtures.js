export const certifications = [1, 2, 3, 4].map((number) => ({
  id: 'demo-' + number,
  title: 'Demo credential ' + number,
  issuer: 'Example issuer',
  image: '/images/certificates/certificate-placeholder.svg',
  imageAlt: 'Illustrative certificate',
  isDemo: true,
  verified: false,
}))
