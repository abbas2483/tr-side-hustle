export default function ServicesPage() {
  return (
    <main className="container-safe py-16">
      <h1 className="text-3xl font-bold">Services</h1>
      <p className="mt-4 max-w-2xl text-slate-300">What you get as a member of our Telegram:</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {[{
          title: 'Intraday Signals',
          desc: 'Real-time levels and alerts with risk defined.'
        },{
          title: 'Swing Setups',
          desc: 'Multi-day setups with clear invalidation and targets.'
        },{
          title: 'Education',
          desc: 'Risk management, playbook building, and review sessions.'
        }].map(s => (
          <div key={s.title} className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <h3 className="font-medium">{s.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{s.desc}</p>
          </div>
        ))}
      </div>
    </main>
  )
} 