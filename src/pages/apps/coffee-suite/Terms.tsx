import { LegalPage, type Clause } from '../Legal'

const sections: Clause[] = [
  {
    num: '01',
    heading: 'The app.',
    body: "Coffee Suite is provided free, as is, by Noah McClung. Your use of it is also governed by Apple's Standard Licensed Application End User License Agreement.",
  },
  {
    num: '02',
    heading: 'Estimates, not advice.',
    body: "Calories, caffeine and recipe details are estimates based on USDA FoodData Central and common café recipes. They aren't medical, dietary or health advice. Talk to a professional about caffeine limits that are right for you.",
  },
  {
    num: '03',
    heading: 'Your content.',
    body: 'What you enter stays on your device and belongs to you.',
  },
  {
    num: '04',
    heading: 'Brewing safely.',
    body: "Brewing involves hot water, steam and pressure. Follow your equipment's instructions.",
  },
  {
    num: '05',
    heading: 'Liability.',
    body: "To the extent permitted by law, Coffee Suite is provided without warranties, and Noah McClung isn't liable for damages arising from its use.",
  },
  {
    num: '06',
    heading: 'Changes.',
    body: 'These terms may be updated. The current version and date will always be posted here.',
  },
  {
    num: '07',
    heading: 'Contact.',
    body: null,
  },
]

export function CoffeeSuiteTerms() {
  return <LegalPage title="Terms" docTitle="Terms of Use" updated="12.29.2026" clauses={sections} />
}
