export function AboutPage() {
  return (
    <>
      <section className="bg-navy py-16 text-white"><div className="section-shell"><p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#bdd97c]">About us</p><h1 className="mt-3 max-w-[720px] font-display text-[clamp(38px,6vw,64px)] font-bold leading-[1.05] tracking-[-.055em]">A digital solution for stronger financial security</h1><p className="mt-5 max-w-[620px] text-sm leading-7 text-white/65">NPFVigilant supports incident reporting and case coordination for citizens, financial institutions and investigators.</p></div></section>
      <section className="py-20"><div className="section-shell grid gap-10 lg:grid-cols-2"><div><p className="section-kicker">Our mission</p><h2 className="section-title">Fighting fraud together</h2><p className="mt-5 text-sm leading-7 text-muted">The platform empowers individuals and organizations to report, track and coordinate action on unauthorized transactions and related fraud incidents.</p></div><div className="rounded-2xl bg-[#f2f5fa] p-8"><h3 className="font-display text-xl font-bold text-navy">Built for responsible action</h3><p className="mt-3 text-sm leading-7 text-muted">Accurate reporting, clear case references and protected communication help people take the right next step while reducing avoidable confusion.</p></div></div></section>
    </>
  )
}
