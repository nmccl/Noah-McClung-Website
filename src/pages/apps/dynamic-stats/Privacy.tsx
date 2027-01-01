import { LegalPage, type Clause } from '../Legal'

const sections: Clause[] = [
  {
    num: '01',
    heading: 'What we collect and why.',
    body: (
      <>
        <h3>Information you give us</h3>
        <p>When you connect a source, you enter details so the server can read your stats on your behalf:</p>
        <table><thead><tr><th>Source</th><th>What you enter</th></tr></thead><tbody><tr><td>YouTube</td><td>Your channel handle, and optionally your own YouTube Data API key</td></tr><tr><td>Instagram</td><td>Either you sign in with Facebook and choose the Page linked to your Instagram (we receive a Page access token and your Instagram account ID and username; we never see your password), or you paste an access token from your own Meta app</td></tr><tr><td>TikTok</td><td>Nothing to paste: you sign in on TikTok's own page and approve read-only access. We receive an access token, a refresh token, and your username; we never see your password</td></tr><tr><td>App Store Connect</td><td>An App Store Connect API key (Issuer ID, Key ID, private key), an app's bundle ID, and optionally your vendor number</td></tr><tr><td>GitHub</td><td>A repository name and, optionally, an access token</td></tr><tr><td>Shopify</td><td>Your store's myshopify.com address and the Client ID and Client secret of an app you create for your own store. The server uses them to get a read-only access token that renews daily</td></tr><tr><td>RevenueCat</td><td>Your RevenueCat project App ID and a read-only secret API key</td></tr><tr><td>Stripe</td><td>A restricted, read-only API key</td></tr><tr><td>Mailchimp</td><td>An API key</td></tr><tr><td>Loops</td><td>An API key</td></tr><tr><td>Product Hunt</td><td>A developer token from your own Product Hunt API app</td></tr><tr><td>X</td><td>Your username and a bearer token from your own X developer account. Reads are billed by X to that account</td></tr><tr><td>PostHog</td><td>Your region, project ID, and a read-only personal API key</td></tr><tr><td>Hacker News</td><td>A link to a post</td></tr></tbody></table>
        <p>These are used only to fetch your stats. We never use them for anything else.</p>
        <h3>Information created when you use the app</h3>
        <ul><li><strong>A device credential.</strong> On first launch the app creates a random identifier and secret for your device. The server stores the identifier and a one-way hash (SHA-256) of the secret, never the secret itself. This is not linked to your name, email, or Apple Account.</li><li><strong>Push tokens.</strong> Apple Push Notification service tokens let the server update your Live Activity and send you a summary notification. They identify the app installation, not you.</li><li><strong>Tracking history.</strong> For each thing you track, the server keeps its title, the numbers it collected (for example views, downloads, or points) every 5 minutes, and when tracking started and ended.</li><li><strong>Account totals.</strong> For connected YouTube, Instagram, TikTok, GitHub, and Shopify accounts, the server records the subscriber, follower, star, or total order count about once an hour (every 15 minutes for your free counter). These power growth, milestone projections, and the counter widget.</li><li><strong>Subscription status.</strong> If you subscribe to Dynamic Stats Pro, the app sends the server the purchase record Apple signed for this device. The server checks Apple's signature and keeps only the product (monthly or yearly), when it expires, and Apple's original transaction ID. Payment is handled entirely by Apple; we never see your name, Apple Account, or payment details. The server also notes when your free 7 days of Pro began.</li><li><strong>Widget link.</strong> The counter widget fetches your counter from the server with a random, read-only link stored on your iPhone. It can only read that one number.</li></ul>
        <h3>Information from the services you connect</h3>
        <p>The server reads stats from YouTube, Instagram, TikTok, Shopify, App Store Connect, GitHub, and Hacker News using the details above. For Instagram and TikTok that's the views, likes and comments of the posts you choose to track; it can't post or change anything on your accounts. For Shopify and Stripe it reads order or payment counts, sales or revenue totals, and new-customer counts, plus your newest product's name to start tracking it; it doesn't store your customers' names, emails, addresses, or payment details, and it can't change your store or move money. For Mailchimp and Loops it reads campaign names and totals (opens, clicks, unsubscribes) and, for Mailchimp, your audience size, never the subscriber list. For PostHog it reads totals (page views, visitors, sessions), never individual people. For Product Hunt and X it reads your launches or posts and their public counts. For RevenueCat it reads subscription revenue metrics (MRR, active subscriptions, new subscriptions, churn); it doesn't store your customers' names, emails, or payment details. If you set up App Store Server Notifications, Apple sends the server signed notifications about purchases, renewals, and refunds in your app. The server checks each notification's signature, adds it to a count, and keeps only the notification's ID (to avoid counting it twice). It does not store your customers' transaction details.</p>
        <h3>What we don't collect</h3>
        <p>No name, email, phone number, contacts, location, photos, or browsing history. No advertising identifiers. No analytics or crash-reporting SDKs. We don't track you across other apps or websites.</p>
      </>
    ),
  },
  {
    num: '02',
    heading: "Where it's stored and how it's protected.",
    body: (
      <>
        <ul><li><strong>On your iPhone:</strong> the device credential and the details you enter are stored in the iOS Keychain. They are set to be readable only on this device (they don't sync to iCloud Keychain or restore onto another device). The server address and whether you finished the intro are stored in the app's local settings.</li><li><strong>On the server:</strong> the server runs on Oracle Cloud in the United States. The details you enter are encrypted with AES-256-GCM before they are saved. They are never sent back to the app or shown to anyone. All traffic between the app and the server uses HTTPS.</li><li><strong>Self-hosting:</strong> if you point the app at your own server in Settings, your data goes to that server instead. This policy doesn't cover servers we don't operate.</li></ul>
      </>
    ),
  },
  {
    num: '03',
    heading: 'How long we keep it.',
    body: (
      <>
        <table><thead><tr><th>Data</th><th>Kept</th></tr></thead><tbody><tr><td>YouTube stats</td><td>Deleted 30 days after tracking ends, as YouTube's API Services policies require</td></tr><tr><td>App Store notification IDs</td><td>Deleted after 30 days</td></tr><tr><td>Your source details (keys, tokens)</td><td>Until you disconnect the source, which deletes them from the server and this iPhone</td></tr><tr><td>Other tracking history (all other platforms)</td><td>Until you ask us to delete it</td></tr><tr><td>Account totals (subscribers, followers, stars)</td><td>30 days</td></tr><tr><td>Subscription status</td><td>Until you ask us to delete it (Apple keeps its own purchase records)</td></tr><tr><td>Device credential and push tokens</td><td>Until you ask us to delete them</td></tr></tbody></table>
      </>
    ),
  },
  {
    num: '04',
    heading: 'Who we share it with.',
    body: (
      <>
        <p>We don't sell or rent your information, and we don't share it for advertising. It only reaches:</p>
        <ul><li><strong>The services you connect</strong> (Google/YouTube, Meta/Instagram/Facebook, TikTok, X, RevenueCat, Shopify, Stripe, Mailchimp, Loops, Product Hunt, PostHog, Apple App Store Connect, GitHub, Hacker News), and only when the server asks them for your stats using the details you provided.</li><li><strong>Apple Push Notification service</strong>, to deliver Live Activity updates and notifications.</li><li><strong>Apple's App Store</strong>, which processes subscription payments. We only receive the signed purchase record described above.</li><li><strong>Oracle Cloud</strong>, which hosts the server and stores its database.</li><li><strong>Authorities</strong>, if the law requires it.</li></ul>
      </>
    ),
  },
  {
    num: '05',
    heading: 'YouTube.',
    body: (
      <>
        <p>Dynamic Stats uses YouTube API Services. By connecting YouTube, you agree to the <a href="https://www.youtube.com/t/terms" target="_blank" rel="noreferrer">YouTube Terms of Service</a>. Google's handling of data is described in the <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google Privacy Policy</a>.</p>
        <p>The app reads only public channel and video statistics (subscribers, views, likes, comments) using our own API key, or one you create in your own Google Cloud project if you choose. It never signs in to your Google account. To stop it, disconnect YouTube in the app, which deletes your channel's stored data from our server; if you added your own key, you can also delete it in the <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noreferrer">Google Cloud console</a>. You can review Google's security settings for connected apps at <a href="https://myaccount.google.com/permissions" target="_blank" rel="noreferrer">myaccount.google.com/permissions</a>.</p>
      </>
    ),
  },
  {
    num: '06',
    heading: 'Your choices and rights.',
    body: (
      <>
        <ul><li><strong>Disconnect a source</strong> in the app (Sources › the source › Disconnect). This stops tracking and deletes its keys from the server and your iPhone.</li><li><strong>Instagram, TikTok, and Shopify access</strong> can also be removed from their side: in Facebook › Settings › Business integrations (or your own Meta app's dashboard), in TikTok › Settings and privacy › Security › Apps and services, or by uninstalling your Dynamic Stats app in Shopify. Disconnecting in Dynamic Stats deletes everything we stored for that account.</li><li><strong>Turn off Live Activities or notifications</strong> at any time in iOS Settings › Dynamic Stats.</li><li><strong>Delete everything:</strong> email us from the address below with the subject "Delete my data". We'll delete your device record, sources, and tracking history within 30 days. Deleting the app removes everything stored on your iPhone.</li><li>Depending on where you live (for example under the GDPR or the CCPA), you may have the right to access, correct, delete, or export your data, or to object to how it's used. Email us to use any of these rights. We don't sell or share personal information as those laws define it.</li></ul>
      </>
    ),
  },
  {
    num: '07',
    heading: 'Children.',
    body: (
      <>
        <p>Dynamic Stats is not directed at children under 13 (or the equivalent minimum age where you live). We don't knowingly collect information from them.</p>
      </>
    ),
  },
  {
    num: '08',
    heading: 'Changes.',
    body: (
      <>
        <p>If we change this policy, we'll update the effective date above. If a change is significant, we'll also tell you in the app.</p>
      </>
    ),
  },
  {
    num: '09',
    heading: 'Contact.',
    body: null,
  },
]

export function DynamicStatsPrivacy() {
  return (
    <LegalPage
      app="dynamicStats"
      title="Privacy"
      docTitle="Privacy Policy"
      updated="11.30.2026"
      intro={
        <>
          <p>Dynamic Stats ("the app", "we", "us") is made by Noah McClung. It shows how something you publish is doing (a video, an app, a release, a post) in a Live Activity on your Lock Screen and in the Dynamic Island.</p>
          <p>This policy explains what the app and its server handle, why, and what control you have. The short version: there are no accounts, no ads, no analytics, and no tracking. We only handle what's needed to fetch your stats and show them on your phone.</p>
        </>
      }
      clauses={sections}
    />
  )
}
