import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import styles from "./paisaflow.module.css";

export const metadata: Metadata = {
  title: "PaisaFlow — Personal Finance, Made Clear",
  description:
    "Meet PaisaFlow, a personal finance app for monthly spending, budgets, bank statement review, and wealth tracking.",
  alternates: { canonical: "/paisaflow" },
  openGraph: {
    title: "PaisaFlow — Personal Finance, Made Clear",
    description:
      "Understand your monthly money with spending, budgets, statement review, and wealth tools in one app.",
    url: "/paisaflow",
    siteName: "Gaurav Chavda",
    type: "website",
    images: ["/paisaflow-icon.png"],
  },
};

const features = [
  {
    number: "01",
    icon: "↗",
    title: "A clearer monthly picture",
    text: "See income, expenses, and month-end balance together, then compare spending across months.",
  },
  {
    number: "02",
    icon: "▤",
    title: "Review bank statements",
    text: "Import supported SBI and IDFC FIRST statements, review detected transactions, and decide what enters your ledger.",
  },
  {
    number: "03",
    icon: "⌁",
    title: "Keep budgets in view",
    text: "Set category budgets, track recurring bills, and get reminders for upcoming due dates.",
  },
  {
    number: "04",
    icon: "◉",
    title: "Understand your wealth",
    text: "Track accounts, balances, transfers, savings goals, and money you have lent to others.",
  },
  {
    number: "05",
    icon: "✳",
    title: "Log with less effort",
    text: "Use optional Android SMS transaction assistance and on-device receipt text recognition to prefill details.",
  },
  {
    number: "06",
    icon: "⌘",
    title: "Make it yours",
    text: "Choose a theme, use privacy controls for balances, and protect the app with your device biometrics.",
  },
];

const screenshots = [
  {
    title: "Monthly dashboard",
    description: "A quick view of income, spending, and daily budget pace.",
    image: "/images/paisaflow/dashboard.webp",
    alt: "PaisaFlow dashboard with monthly balance and quick actions",
  },
  {
    title: "Expense tracking",
    description: "Search and review transactions by date, category, or account.",
    image: "/images/paisaflow/expenses.webp",
    alt: "PaisaFlow expenses list with monthly filters and transaction cards",
  },
  {
    title: "Spending analytics",
    description: "See how category spending adds up across a selected period.",
    image: "/images/paisaflow/analytics.webp",
    alt: "PaisaFlow analytics screen showing spending by category",
  },
  {
    title: "Wealth overview",
    description: "Keep account totals and net worth history together.",
    image: "/images/paisaflow/wealth.webp",
    alt: "PaisaFlow wealth screen with account totals and net worth history",
  },
  {
    title: "Statement review",
    description: "Review statement transactions before importing them.",
    image: "/images/paisaflow/statement-import.webp",
    alt: "PaisaFlow statement import screen with bank choices and review controls",
  },
  {
    title: "Category budgets",
    description: "Follow progress across your monthly spending categories.",
    image: "/images/paisaflow/budgets.webp",
    alt: "PaisaFlow budgets screen with category progress bars",
  },
  {
    title: "Income history",
    description: "Keep incoming payments searchable in one place.",
    image: "/images/paisaflow/income.webp",
    alt: "PaisaFlow income list with month and category filters",
  },
];

const androidApkUrl =
  "https://github.com/GauravChavda1/gaurav-portfolio-v2/releases/download/paisaflow-v1.0.0-build2/PaisaFlow-Android-1.0.0-latest.apk";

export default function PaisaFlowPage() {
  return (
    <main className={styles.page}>
      <div className={styles.ambient} aria-hidden="true" />
      <header className={styles.header}>
          <Link className={styles.wordmark} href="/paisaflow" aria-label="PaisaFlow home">
          <Image
            src="/paisaflow-icon.png"
            alt=""
            width={42}
            height={42}
            className={styles.logo}
            priority
          />
          <span>PaisaFlow</span>
          </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="#screenshots">Screenshots</a>
          <a href="#features">Features</a>
          <a href="#privacy">Privacy</a>
          <Link href="/privacy-policy">Privacy policy</Link>
        </nav>
        <a className={styles.navCta} href={androidApkUrl}>
          Download Android app <span aria-hidden="true">↓</span>
        </a>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}><span /> PERSONAL FINANCE, MADE CLEAR</div>
          <h1>Know where your money goes. <em>Choose what comes next.</em></h1>
          <p className={styles.lede}>
            PaisaFlow brings monthly spending, budgets, bank statement review, and wealth tracking into one calm, practical space.
          </p>
          <div className={styles.actions}>
            <a className={styles.downloadButton} href={androidApkUrl}>
              <span className={styles.androidGlyph}>▣</span> Download for Android
              <span className={styles.downloadSize}>105 MB · Universal · v1.0.0</span>
            </a>
            <Link className={styles.textLink} href="/privacy-policy">Read the privacy policy <span aria-hidden="true">→</span></Link>
          </div>
          <div className={styles.availability}>
            <span className={styles.statusDot} /> Early access · Android · Not on Google Play yet
          </div>
        </div>

        <div className={styles.heroVisual} aria-label="PaisaFlow app preview">
          <div className={`${styles.orbit} ${styles.orbitOne}`} />
          <div className={`${styles.orbit} ${styles.orbitTwo}`} />
          <div className={styles.phone}>
            <div className={styles.phoneTop}><span>9:41</span><span>● ● ▰</span></div>
            <div className={styles.phoneHeader}>
              <div><small>Good morning</small><strong>Your money, in focus</strong></div>
              <span className={styles.avatar}>G</span>
            </div>
            <div className={styles.balanceCard}>
              <div className={styles.balanceLabel}>October overview <span>•••</span></div>
              <strong>₹ 42,680<span>.00</span></strong>
              <div className={styles.balanceMeta}><span>Income <b>₹58,000</b></span><span>Expenses <b>₹15,320</b></span></div>
              <div className={styles.chart} aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </div>
            <div className={styles.sectionRow}><strong>Quick actions</strong><small>See all</small></div>
            <div className={styles.quickActions}>
              <span><b className={styles.actionIcon}>＋</b>Expense</span>
              <span><b className={styles.actionIcon}>↗</b>Income</span>
              <span><b className={styles.actionIcon}>▤</b>Statement</span>
            </div>
            <div className={styles.sectionRow}><strong>Recent activity</strong><small>This month</small></div>
            <div className={styles.transaction}><span className={styles.transactionIcon}>◈</span><span><b>Groceries</b><small>Today · Food</small></span><strong>− ₹840</strong></div>
            <div className={styles.transaction}><span className={`${styles.transactionIcon} ${styles.violet}`}>⌂</span><span><b>Monthly salary</b><small>Yesterday · Income</small></span><strong className={styles.income}>+ ₹42,000</strong></div>
          </div>
          <div className={`${styles.floatCard} ${styles.floatTop}`}><span>↘</span><div><small>Spending this month</small><b>On track</b></div></div>
          <div className={`${styles.floatCard} ${styles.floatBottom}`}><span>₹</span><div><small>Today’s guide</small><b>Safe spend ₹1,240</b></div></div>
        </div>
      </section>

      <section className={styles.trustStrip}>
        <span>MADE FOR EVERYDAY MONEY</span><b>Monthly clarity</b><b>Private statement review</b><b>One place for your accounts</b>
      </section>

      <section className={styles.screenshotsSection} id="screenshots" aria-labelledby="screenshots-title">
        <div className={styles.screenshotsIntro}>
          <div>
            <div className={styles.eyebrow}>MADE FOR YOUR PHONE</div>
            <h2 id="screenshots-title">A closer look at <em>PaisaFlow.</em></h2>
          </div>
          <p>Explore the screens for everyday tracking, statement review, and a clearer view of your money.</p>
        </div>
        <div className={styles.screenshotGrid} aria-label="PaisaFlow app screenshots">
          {screenshots.map((screenshot, index) => (
            <article className={styles.screenshotCard} key={screenshot.title}>
              <div className={styles.screenshotDevice}>
                <Image
                  src={screenshot.image}
                  alt={screenshot.alt}
                  width={640}
                  height={1431}
                  sizes="(max-width: 680px) 72vw, (max-width: 1000px) 34vw, 22vw"
                  className={styles.screenshotImage}
                  priority={index < 2}
                />
              </div>
              <div className={styles.screenshotCaption}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{screenshot.title}</h3><p>{screenshot.description}</p></div>
              </div>
            </article>
          ))}
        </div>
        <p className={styles.screenshotPrivacy}>Screens shown are from the current development build.</p>
      </section>

      <section className={styles.featuresSection} id="features">
        <div className={styles.sectionIntro}>
          <div className={styles.eyebrow}>A LITTLE MORE CONTROL</div>
          <h2>Everything you need to feel <em>in control.</em></h2>
          <p>Useful tools for day-to-day finances, designed around your monthly life.</p>
        </div>
        <div className={styles.featureGrid}>
          {features.map((feature) => (
            <article className={styles.featureCard} key={feature.number}>
              <div className={styles.featureTop}><span className={styles.featureIcon}>{feature.icon}</span><span>{feature.number}</span></div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.privacySection} id="privacy">
        <div className={styles.privacyMark} aria-hidden="true">⌑</div>
        <div>
          <div className={styles.eyebrow}>YOUR FINANCES STAY YOURS</div>
          <h2>Designed with privacy <em>in mind.</em></h2>
          <p>Statements are parsed on your device. SMS tools are optional on Android. You review statement transactions before importing them. Cloud sync is tied to your signed-in account.</p>
          <Link className={styles.textLink} href="/privacy-policy">See how data is handled <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.privacyPoints}>
          <p><span>✓</span> Bank PDFs are processed locally</p>
          <p><span>✓</span> Review before statement import</p>
          <p><span>✓</span> SMS permissions are optional</p>
          <p><span>✓</span> Delete your account in the app</p>
        </div>
      </section>

      <section className={styles.finalCta}>
        <div><div className={styles.eyebrow}>PAISAFLOW · EARLY ACCESS</div><h2>A clearer month starts <em>with one small step.</em></h2></div>
        <a className={styles.ctaButton} href={androidApkUrl}>Download Android app <span aria-hidden="true">↓</span></a>
      </section>

      <footer className={styles.footer}>
        <Link className={styles.wordmark} href="/paisaflow"><Image src="/paisaflow-icon.png" alt="" width={32} height={32} className={styles.logo} /><span>PaisaFlow</span></Link>
        <p>A personal finance project by Gaurav Chavda.</p>
        <div><Link href="/privacy-policy">Privacy policy</Link><a href="mailto:gauravchavda3430@gmail.com">Contact</a><Link href="/">gauravchavda.in</Link></div>
        <small>© {new Date().getFullYear()} Gaurav Chavda. All rights reserved.</small>
      </footer>
    </main>
  );
}
