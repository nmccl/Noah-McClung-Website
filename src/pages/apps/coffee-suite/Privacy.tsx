import { LegalPage, type Clause } from '../Legal'

const sections: Clause[] = [
  {
    num: '01',
    heading: 'What we collect.',
    body: 'Nothing. Coffee Suite does not collect, store, or transmit any personal data. There are no accounts, no analytics, no advertising, and no tracking.',
  },
  {
    num: '02',
    heading: 'What stays on your device.',
    body: "The drinks, logs, café visits, bean notes and settings you create are stored only on your iPhone using Apple's on-device storage. We can't see them.",
  },
  {
    num: '03',
    heading: 'Third parties.',
    body: "Coffee Suite doesn't include third-party SDKs and doesn't share data with anyone.",
  },
  {
    num: '04',
    heading: 'Deleting your data.',
    body: 'Deleting the app removes everything it stored.',
  },
  {
    num: '05',
    heading: 'Children.',
    body: "Coffee Suite doesn't collect data from anyone, including children.",
  },
  {
    num: '06',
    heading: 'Changes.',
    body: 'If this policy changes, the new version will be posted here with a new date.',
  },
  {
    num: '07',
    heading: 'Contact.',
    body: null,
  },
]

export function CoffeeSuitePrivacy() {
  return (
    <LegalPage
      title="Privacy"
      docTitle="Privacy Policy"
      updated="12.29.2026"
      intro="Coffee Suite is made by Noah McClung. This policy covers the Coffee Suite iPhone app."
      clauses={sections}
    />
  )
}
