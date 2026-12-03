import type { Metadata } from "next";
import Link from "next/link";
import styles from "./privacy.module.css";

export const metadata: Metadata = {
  title: "PaisaFlow Privacy Policy",
  description:
    "Learn what PaisaFlow collects, how financial and SMS information is handled, and how to delete your account.",
  alternates: { canonical: "/privacy-policy" },
};

const updated = "December 3, 2026";

export default function PrivacyPolicyPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/paisaflow" className={styles.brand}><span className={styles.brandMark}>₹</span> PaisaFlow</Link>
        <Link href="/paisaflow" className={styles.back}>← Back to PaisaFlow</Link>
      </header>
      <article className={styles.article}>
        <div className={styles.kicker}>PRIVACY &amp; DATA</div>
        <h1>Privacy Policy</h1>
        <p className={styles.updated}>Effective date: {updated}</p>
        <p className={styles.intro}>
          This policy explains how Gaurav Chavda (“we”, “us”) handles information when you use PaisaFlow, a personal finance app. PaisaFlow is currently distributed directly for Android testing and is not listed on Google Play.
        </p>

        <section>
          <h2>1. Information you choose to provide</h2>
          <p>Depending on the features you use, PaisaFlow may process:</p>
          <ul>
            <li>Account details such as your email address, display name, and Firebase account identifier when you sign in with email or Google.</li>
            <li>Financial records you enter or approve, such as income, expenses, categories, budgets, recurring bills, accounts, transfers, savings goals, repayments, and statement-imported transactions.</li>
            <li>Receipt images you choose to attach to an expense.</li>
            <li>SMS sender and message content on Android if you grant SMS permission and use SMS review or automatic transaction saving.</li>
            <li>Bank statement PDFs and their passwords when you choose to import a statement.</li>
          </ul>
        </section>

        <section>
          <h2>2. How SMS and statement imports work</h2>
          <p>SMS access is optional and is used only on Android. SMS content is read and parsed on your device. SMS messages kept in the review inbox are stored locally on that device. If you enable automatic saving, PaisaFlow sends the extracted transaction fields—such as amount, date, merchant or description, direction, category, and a matched account—to your signed-in Firebase account. The app does not intentionally upload the complete raw SMS message as a message record. Transactions added from SMS appear in your financial records and are subject to the same cloud storage and deletion rules as other records.</p>
          <p>Statement PDFs are parsed on your device. A PDF and its password are not uploaded as part of statement import. Only transactions you approve are saved to your Firebase account. If you choose to remember a statement password, it is stored in secure storage on your device.</p>
        </section>

        <section>
          <h2>3. Receipt scanning and images</h2>
          <p>Receipt text recognition runs on your device to suggest merchant, date, and amount. Scanning does not itself upload the receipt. If you attach a receipt image to an expense, the image is uploaded to Firebase Storage under your account so it can be shown with that expense.</p>
        </section>

        <section>
          <h2>4. Where information is stored</h2>
          <p>Sign-in and cloud financial records use Google Firebase services, including Firebase Authentication and Cloud Firestore. Receipt images you attach use Firebase Storage. The Firestore database for this project is configured in the United States; Google may process data as described in its service terms and privacy documentation. Some preferences, SMS review data, and remembered PDF passwords are kept on your device. Remembered PDF passwords use the device’s secure storage.</p>
          <p>The app also uses Firebase App Check to help protect requests to Firebase services. The app does not connect to your bank, initiate payments, sell financial data, or use it for targeted advertising.</p>
        </section>

        <section>
          <h2>5. Why we use information</h2>
          <ul>
            <li>To provide sign-in, sync your records between your devices, and keep your account available.</li>
            <li>To show the budgets, reports, reminders, comparisons, and other features you request.</li>
            <li>To parse SMS, statements, or receipts on-device and prepare transaction suggestions.</li>
            <li>To protect the service, troubleshoot failures, and respond to support requests.</li>
          </ul>
        </section>

        <section>
          <h2>6. Sharing</h2>
          <p>We do not sell or rent your personal or financial information. Information is shared with Google Firebase only as needed to provide authentication, cloud sync, file storage, and app security. If you use your device’s share or export options, you choose the destination and are responsible for what you share.</p>
        </section>

        <section>
          <h2>7. Retention and deletion</h2>
          <p>Your cloud account data is retained while your account remains active. You can request deletion from Profile &amp; Settings in PaisaFlow. The deletion flow reauthenticates you, then attempts to remove your account’s Firestore records and stored receipt images before deleting the Firebase account. Local preferences and remembered statement passwords are also cleared. A network connection is required; if deletion fails partway, retry from the app. Google may retain limited records for a period under its own security, legal, or backup practices. Data you exported or shared outside PaisaFlow must be deleted from that destination separately.</p>
        </section>

        <section>
          <h2>8. Security and your choices</h2>
          <p>Cloud records are scoped to the signed-in account using Firebase security rules. You control optional SMS access, automatic SMS saving, receipt attachments, app lock, and whether to remember a PDF password. No method of storing or transmitting information is completely secure, so protect your device and sign out on devices you do not control.</p>
        </section>

        <section>
          <h2>9. Children’s privacy</h2>
          <p>PaisaFlow is a general personal-finance tool and is not designed for children. We do not knowingly collect personal information from children.</p>
        </section>

        <section>
          <h2>10. Changes and contact</h2>
          <p>This policy may be updated as PaisaFlow changes. The current version and effective date will be posted on this page. For privacy questions or account-data requests, contact <a href="mailto:gauravchavda3430@gmail.com">gauravchavda3430@gmail.com</a>.</p>
        </section>

        <aside className={styles.notice}>
          This is the app’s current privacy disclosure, written to describe its implemented data flows. If distribution expands beyond personal testing, review it against the laws and disclosures that apply to your audience and hosting region.
        </aside>
        <p className={styles.external}>Google Privacy Policy: <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">policies.google.com/privacy</a></p>
      </article>
      <footer className={styles.footer}><span>© {new Date().getFullYear()} Gaurav Chavda · PaisaFlow</span><Link href="/paisaflow">Product page</Link></footer>
    </main>
  );
}
