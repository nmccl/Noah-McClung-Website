import { LegalPage, type Clause } from '../Legal'

const sections: Clause[] = [
  {
    num: '01',
    heading: 'What the service does.',
    body: (
      <>
        <p>Dynamic Stats reads statistics from services you connect (such as YouTube, Instagram, TikTok, X, RevenueCat, Shopify, Stripe, Mailchimp, Loops, Product Hunt, PostHog, App Store Connect, GitHub, and Hacker News) and shows them in the app, in widgets, and in a Live Activity on your iPhone for up to 8 hours at a time.</p>
      </>
    ),
  },
  {
    num: '02',
    heading: 'Free features, the 7-day Pro period, and Dynamic Stats Pro.',
    body: (
      <>
        <ul><li><strong>Free:</strong> one account counter (for example your subscriber, follower, or star count) in the app and its widget, for as long as you use the app.</li><li><strong>7 days of Pro, free:</strong> when you first open a version of the app that offers Dynamic Stats Pro, every Pro feature is available for 7 days at no cost. This period is not a subscription and is never converted into a charge. When it ends, the app keeps your free counter unless you choose to subscribe.</li><li><strong>Dynamic Stats Pro</strong> is an optional auto-renewing subscription, offered monthly or yearly. It includes live tracking in Live Activities, automatic starts when you publish, counters for every connected platform and account, and Insights. The price and billing period are shown in the app before you buy.</li><li><strong>Billing and renewal:</strong> payment is charged to your Apple Account when you confirm the purchase. The subscription renews automatically for the same period and price unless you cancel at least 24 hours before the end of the current period; your account is charged for renewal within the 24 hours before the period ends.</li><li><strong>Cancelling:</strong> manage or cancel any time in your iPhone's Settings › your name › Subscriptions. Cancelling stops future renewals; Pro stays available until the end of the period you paid for.</li><li><strong>Refunds</strong> are handled by Apple under its policies. See <a href="https://reportaproblem.apple.com" target="_blank" rel="noreferrer">reportaproblem.apple.com</a>.</li><li><strong>Price changes:</strong> if the price changes, Apple notifies you in advance and, where required, asks for your consent before you're charged the new price.</li><li>We may change which features are free or included in Pro. We won't remove a Pro feature you've paid for during your current subscription period.</li></ul>
      </>
    ),
  },
  {
    num: '03',
    heading: 'Your accounts and keys.',
    body: (
      <>
        <ul><li>You may only connect accounts, apps, channels, and repositories that you own or are authorized to access.</li><li>You are responsible for the API keys and tokens you provide. Give them only the access the setup guide asks for, and revoke them with their provider if you think they've been exposed.</li><li>You are responsible for complying with the terms of every service you connect. These include the <a href="https://www.youtube.com/t/terms" target="_blank" rel="noreferrer">YouTube Terms of Service</a>, Apple's developer agreements, <a href="https://www.shopify.com/legal/terms" target="_blank" rel="noreferrer">Shopify's Terms of Service</a>, <a href="https://docs.github.com/site-policy/github-terms/github-terms-of-service" target="_blank" rel="noreferrer">GitHub's Terms of Service</a>, and Meta's and TikTok's terms. Some services charge you for API access (for example X bills reads to your own developer account); those charges are between you and that service. Dynamic Stats is not affiliated with or endorsed by Google, YouTube, Meta, Instagram, TikTok, X, RevenueCat, Shopify, Stripe, Mailchimp, Loops, Product Hunt, PostHog, Apple, GitHub, or Y Combinator.</li></ul>
      </>
    ),
  },
  {
    num: '04',
    heading: 'Acceptable use.',
    body: (
      <>
        <p>Don't:</p>
        <ul><li>use the service to access data you're not entitled to;</li><li>attempt to disrupt, overload, probe, or reverse engineer the server, or get around its limits;</li><li>use the service for anything unlawful.</li></ul>
        <p>We may suspend or end access for anyone who breaks these rules.</p>
      </>
    ),
  },
  {
    num: '05',
    heading: 'Accuracy and availability.',
    body: (
      <>
        <p>Stats come from third-party services and may be delayed, estimated, incomplete, or wrong. Some numbers are published by their source only once a day; for example, App Store downloads and proceeds show the previous day.</p>
        <p>Live Activity updates depend on Apple's push service and iOS, which may delay or limit them. The service may change, pause, or stop at any time. Don't rely on it for financial, legal, or business decisions.</p>
      </>
    ),
  },
  {
    num: '06',
    heading: 'Ownership.',
    body: (
      <>
        <p>The app, its design, and its code belong to us. Your data and your connected accounts remain yours. You give us permission to use what you provide only to run the service for you, as described in the <a href="/work/dynamic-stats/privacy">Privacy Policy</a>.</p>
      </>
    ),
  },
  {
    num: '07',
    heading: 'Self-hosting.',
    body: (
      <>
        <p>You may point the app at a server you run. In that case you are responsible for that server, its security, and the data on it.</p>
      </>
    ),
  },
  {
    num: '08',
    heading: 'Disclaimer.',
    body: (
      <>
        <p>The service is provided "as is" and "as available", without warranties of any kind, express or implied. This includes merchantability, fitness for a particular purpose, and non-infringement, to the fullest extent the law allows.</p>
      </>
    ),
  },
  {
    num: '09',
    heading: 'Limitation of liability.',
    body: (
      <>
        <p>To the fullest extent the law allows, we are not liable for any indirect, incidental, special, consequential, or punitive damages. This includes lost profits, revenue, or data arising from your use of the service. Our total liability for any claim is limited to the amount you paid for the app and any subscription in the 12 months before the claim, or US$10 if you paid nothing.</p>
      </>
    ),
  },
  {
    num: '10',
    heading: 'Apple App Store terms.',
    body: (
      <>
        <p>You downloaded the app from Apple's App Store, so these terms also apply:</p>
        <ul><li>These terms are between you and us, not Apple. Apple is not responsible for the app or its content.</li><li>Apple has no obligation to provide maintenance or support for the app.</li><li>If the app fails to conform to any applicable warranty, you may notify Apple, and Apple will refund the purchase price, if any. To the maximum extent the law allows, Apple has no other warranty obligation for the app.</li><li>Apple is not responsible for any claims relating to the app, including product liability, legal or regulatory compliance, consumer protection, or intellectual property claims. We are responsible for those, to the extent these terms don't disclaim them.</li><li>You represent that you are not located in a country subject to a U.S. government embargo or designated as "terrorist supporting", and that you are not on any U.S. government list of prohibited or restricted parties.</li><li>Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them against you.</li><li>Your use of the app must also follow the App Store's <a href="https://www.apple.com/legal/internet-services/itunes/us/terms.html" target="_blank" rel="noreferrer">Usage Rules</a>.</li></ul>
      </>
    ),
  },
  {
    num: '11',
    heading: 'Ending use.',
    body: (
      <>
        <p>You can stop at any time: disconnect your sources and delete the app. Deleting the app does not cancel a subscription; cancel it in Settings › your name › Subscriptions. To have your server data deleted, see the <a href="/work/dynamic-stats/privacy">Privacy Policy</a>.</p>
      </>
    ),
  },
  {
    num: '12',
    heading: 'Changes and governing law.',
    body: (
      <>
        <p>We may update these terms. We'll change the effective date above, and if a change is significant, we'll tell you in the app. Continuing to use the service means you accept the updated terms.</p>
        <p>These terms are governed by the laws of the State of Nevada, USA, without regard to conflict-of-law rules.</p>
      </>
    ),
  },
  {
    num: '13',
    heading: 'Contact.',
    body: null,
  },
]

export function DynamicStatsTerms() {
  return (
    <LegalPage
      app="dynamicStats"
      title="Terms"
      docTitle="Terms of Use"
      updated="11.30.2026"
      intro={
        <>
          <p>These terms are an agreement between you and Noah McClung ("we", "us") about your use of the Dynamic Stats app and its server ("the service"). By using the service, you agree to them. If you don't agree, don't use the service.</p>
        </>
      }
      clauses={sections}
    />
  )
}
