import Link from 'next/link'
import Image from 'next/image'
import { siteConfig } from '@/config/site'

const CTAButton = () => (
  <Link
    href={siteConfig.telegramUrl}
    className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:translate-y-[-1px] hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300"
    target="_blank"
    rel="noreferrer"
  >
    Join Telegram Free
  </Link>
)

const Section = ({ id, children, className = '' }: { id: string; children: React.ReactNode; className?: string }) => (
  <section id={id} className={`mx-auto w-full max-w-7xl px-6 ${className}`}>{children}</section>
)

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col gap-24">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_50%_0%,rgba(16,185,129,0.15)_0%,rgba(15,23,42,0)_70%)]" />
        <Section id="hero" className="pt-28 pb-20 text-center">
          <p className="mb-4 inline-block rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1 text-xs text-slate-300">
            {siteConfig.name}
          </p>
          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-bold leading-tight md:text-6xl">
            Consistant Business Tips You Can Actually Use Today
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-slate-300">
            reliable bussiness tips
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <CTAButton />
            <Link href="#faq" className="px-6 py-3 text-base font-medium text-slate-300 underline/30 hover:underline">
              Learn more
            </Link>
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-emerald-300">
            Join our TELEGRAM Channel today and get exclusive VIP access to live Strategies & Signal
          </p>
          <div className="pointer-events-none mx-auto mt-16 h-56 w-full max-w-4xl rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="h-full w-full rounded-lg bg-gradient-to-br from-slate-800 via-slate-900 to-black" />
          </div>
          <p className="mt-4 text-xs text-slate-400">No spam. Free to join. Leave anytime.</p>
        </Section>
      </header>

      <Section id="proof">
        <h2 className="text-2xl font-semibold">Why traders trust us</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[{
            title: 'Clear entries & exits',
            desc: 'Actionable setups with risk defined. No vague calls.'
          }, {
            title: 'Daily market brief',
            desc: 'Pre-market levels and narratives to navigate the day.'
          }, {
            title: 'Beginners welcome',
            desc: 'Simple explanations. We avoid jargon.'
          }].map((f) => (
            <div key={f.title} className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="font-medium">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{f.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/40 p-3">
          <div className="rounded-xl bg-black/30 p-2">
            <Image src="/vip-members.png" alt="VIP members sharing profits" width={360} height={720} className="mx-auto h-auto w-full max-w-md rounded-md" />
          </div>
          <p className="mt-3 text-center text-sm text-slate-400">Real messages from members celebrating wins.</p>
        </div>
      </Section>

      <Section id="features">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">What you get inside</h2>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              <li>• Intraday and swing setups with levels</li>
              <li>• Risk management and sizing guidance</li>
              <li>• Macro/sector watchlists and catalysts</li>
              <li>• Live updates via Telegram</li>
            </ul>
            <div className="mt-6"><CTAButton /></div>
          </div>
          <div className="h-72 rounded-xl border border-slate-800 bg-slate-900/50" />
        </div>
      </Section>

      <Section id="testimonials">
        <h2 className="text-2xl font-semibold">Results from real members</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {["Up 12% in 3 weeks", "Finally consistent", "Clear entries helped a lot"].map((quote, i) => (
            <div key={i} className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-sm text-slate-300">
              “{quote}”
            </div>
          ))}
        </div>
      </Section>

      <Section id="faq" className="pb-10">
        <h2 className="text-2xl font-semibold">Frequently asked</h2>
        <div className="mt-6 space-y-4">
          <details className="rounded-lg border border-slate-800 bg-slate-900/50 p-4">
            <summary className="cursor-pointer font-medium">Is this free?</summary>
            <p className="mt-2 text-sm text-slate-300">Yes, joining the Telegram is free. Premium may be available later.</p>
          </details>
          <details className="rounded-lg border border-slate-800 bg-slate-900/50 p-4">
            <summary className="cursor-pointer font-medium">Is this financial advice?</summary>
            <p className="mt-2 text-sm text-slate-300">No. Educational content only. Trade at your own risk.</p>
          </details>
          <details className="rounded-lg border border-slate-800 bg-slate-900/50 p-4">
            <summary className="cursor-pointer font-medium">Which markets do you cover?</summary>
            <p className="mt-2 text-sm text-slate-300">Major indices, large-cap stocks, and popular crypto pairs.</p>
          </details>
          <div className="pt-2"><CTAButton /></div>
        </div>
      </Section>

      <Section id="disclaimer" className="pb-24">
        <p className="mx-auto max-w-4xl text-center text-[10px] leading-relaxed text-slate-500 sm:text-xs">
          DISCLAIMER: Trading involves risks, Results are not guaranteed. Past performance is not indicate of future outcomes. Do it on your own risk, I&apos;m not responsible for your loss. 18+ Only
        </p>
      </Section>

      <footer className="border-t border-slate-800 py-10">
        <Section id="footer" className="text-sm text-slate-400">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p>© {new Date().getFullYear()} {siteConfig.name}. Educational only.</p>
            <div className="flex items-center gap-4">
              <Link href={siteConfig.telegramUrl} target="_blank" className="hover:text-white">Telegram</Link>
              <Link href={siteConfig.social.twitter} target="_blank" className="hover:text-white">Twitter</Link>
              <Link href={siteConfig.social.youtube} target="_blank" className="hover:text-white">YouTube</Link>
            </div>
          </div>
        </Section>
      </footer>
    </main>
  )
}
