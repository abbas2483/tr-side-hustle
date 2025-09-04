export default function AboutPage() {
  return (
    <main className="container-safe py-16">
      <h1 className="text-3xl font-bold">About trading side hustle</h1>
      <p className="mt-4 max-w-2xl text-slate-300">
        We share clear, educational trading insights designed to help you make better decisions.
        Our focus is on risk management, actionable levels, and narrative-driven context.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="font-semibold">Our approach</h2>
          <p className="mt-2 text-sm text-slate-300">Level-first analysis, clear entries/exits, defined risk, and continuous learning.</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="font-semibold">Who we help</h2>
          <p className="mt-2 text-sm text-slate-300">New and intermediate traders who want structure, not noise.</p>
        </div>
      </div>
    </main>
  )
} 