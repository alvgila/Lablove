export const productForms = ['drops', 'ointment', 'spray', 'other']

// Every product that is not listed here comes as eye drops.
const formBySlug = {
  cicatrizante: 'ointment',
  'cc-t': 'ointment',
  isami: 'ointment',
  visufenicol: 'ointment',
  'pinkeye-sin': 'spray',
  'pinkeye-con': 'spray',
  vistasedan: 'other',
  'test-schirmer': 'other',
}

export function getProductForm(slug) {
  return formBySlug[slug] ?? 'drops'
}
