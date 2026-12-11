import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Apple } from "lucide-react";

const projects = {
  digicash: {
    title: "DigiCash Wallet App",
    keyword: "Flutter fintech wallet app",
    description: "A secure Flutter fintech platform with dedicated Merchant and Customer apps, wallet management, PIN reset flows, and biometric authentication.",
    details: ["Built separate experiences for merchants and customers.", "Implemented secure wallet management, PIN reset, and biometric authentication.", "Structured the app with Provider and MVVM for maintainable feature delivery."],
    tags: ["Flutter", "Provider", "MVVM", "Firebase", "Biometrics"],
    links: [{ label: "Merchant app on Google Play", href: "https://play.google.com/store/apps/details?id=com.digicash.digital.digicash&hl=en_IN" }, { label: "Customer app on Google Play", href: "https://play.google.com/store/apps/details?id=com.digicash.customerapp.digicash_customer&hl=en_IN" }],
  },
  sunoosakhi: {
    title: "SunooSakhi Community",
    keyword: "Flutter women community app",
    description: "A women-focused social and community platform for safe communication and connections, available on Android and iOS.",
    details: ["Delivered real-time chat and community features.", "Built the product with Firebase and GetX for responsive interactions.", "Created a scalable Flutter foundation for continued feature expansion."],
    tags: ["Flutter", "GetX", "Firebase", "Chat", "Community"],
    links: [{ label: "SunooSakhi on Google Play", href: "https://play.google.com/store/apps/details?id=com.sunoosakhi.app" }, { label: "SunooSakhi on the App Store", href: "https://apps.apple.com/in/app/sunoosakhi/id6797490475", apple: true }],
  },
  hrms: {
    title: "HRMS Employee App",
    keyword: "Flutter background location tracking app",
    description: "A Flutter HR management app with persistent background location tracking from employee check-in through check-out, even when the app is closed.",
    details: ["Implemented reliable foreground-service location tracking.", "Added leave management, sales targets, and client visit logging.", "Delivered real-time admin notices and check-in/check-out workflows."],
    tags: ["Flutter", "REST APIs", "Background Location", "HR Tech", "Foreground Service"],
    links: [{ label: "HRMS on Google Play", href: "https://play.google.com/store/apps/details?id=com.newpraso.hrms" }],
  },
  cricpg: {
    title: "CricPG — Live Cricket",
    keyword: "Flutter WebSocket live score app",
    description: "A real-time cricket score app with 5K+ Google Play downloads, WebSocket updates, upcoming matches, and complete past match history on Android and iOS.",
    details: ["Used WebSockets to deliver live match updates without polling.", "Built live scores, upcoming fixtures, and past-match history.", "Published the production app on Google Play and the App Store."],
    tags: ["Flutter", "WebSockets", "Real-time", "REST APIs", "Sports Tech"],
    links: [{ label: "CricPG on Google Play", href: "https://play.google.com/store/apps/details?id=com.iottive.cricket_app" }, { label: "CricPG on the App Store", href: "https://apps.apple.com/in/app/cricpg/id6468638424", apple: true }],
  },
} as const;

type Slug = keyof typeof projects;

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects[slug as Slug];
  if (!project) return { title: "Project not found | Gaurav Chavda" };
  return { title: `${project.title} | ${project.keyword} | Gaurav Chavda`, description: project.description, alternates: { canonical: `https://gauravchavda.in/projects/${slug}` } };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects[slug as Slug];
  if (!project) return <main className="min-h-screen bg-[#030712] p-10 text-white">Project not found.</main>;
  const jsonLd = { "@context": "https://schema.org", "@type": "CreativeWork", name: project.title, description: project.description, url: `https://gauravchavda.in/projects/${slug}`, creator: { "@type": "Person", name: "Gaurav Chavda", url: "https://gauravchavda.in" } };
  return (
    <main className="min-h-screen bg-[#030712] px-6 py-12 text-slate-200 sm:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-4xl">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={16} /> Back to projects</Link>
        <header className="mt-12"><p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">Flutter case study</p><h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-6xl">{project.title}</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-slate-400">{project.description}</p></header>
        <section className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8"><h2 className="text-2xl font-semibold text-white">What I built</h2><ul className="mt-5 space-y-3 text-slate-400">{project.details.map((detail) => <li key={detail}>• {detail}</li>)}</ul><div className="mt-7 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-sm text-cyan-200">{tag}</span>)}</div></section>
        <section className="mt-8"><h2 className="text-2xl font-semibold text-white">Published app</h2><div className="mt-5 flex flex-wrap gap-3">{project.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10">{"apple" in link && link.apple ? <Apple size={16} /> : <span aria-hidden="true">▶</span>}{link.label}<ArrowUpRight size={14} /></a>)}</div></section>
      </div>
    </main>
  );
}
