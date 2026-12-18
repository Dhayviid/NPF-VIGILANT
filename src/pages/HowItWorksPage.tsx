import { Link } from 'react-router-dom'
import { LuFilePenLine, LuFingerprint, LuUsers, LuArrowRight } from 'react-icons/lu'

const steps = [
  { icon: LuFilePenLine, title: 'Submit a report', text: 'Provide accurate incident details through the public quick report flow.' },
  { icon: LuFingerprint, title: 'Receive a reference', text: 'Registered users retain a case reference for follow-up and tracking.' },
  { icon: LuUsers, title: 'Coordinate with investigators', text: 'Relevant case information can be reviewed by authorized investigators and institutions.' },
]

export function HowItWorksPage() {
  return (
    <>
      <section className="bg-navy py-16 text-white"><div className="section-shell"><p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#bdd97c]">How it works</p><h1 className="mt-3 max-w-[700px] font-display text-[clamp(38px,6vw,64px)] font-bold leading-[1.05] tracking-[-.055em]">A clearer path for reporting and tracking</h1><p className="mt-5 max-w-[580px] text-sm leading-7 text-white/65">Understand the main steps from incident submission to case follow-up.</p></div></section>
      <section className="py-20"><div className="section-shell grid gap-5 md:grid-cols-3">{steps.map((step, index) => {const Icon=step.icon;return <article className="rounded-xl border border-[#e7ebf0] p-6" key={step.title}><div className="flex items-center justify-between"><span className="feature-icon"><Icon className="h-5 w-5" /></span><span className="text-xs font-bold text-[#97a3b5]">0{index+1}</span></div><h2 className="mt-7 font-display text-xl font-bold text-navy">{step.title}</h2><p className="mt-3 text-sm leading-7 text-muted">{step.text}</p></article>})}</div></section>
      <section className="pb-20"><div className="section-shell rounded-2xl bg-[#eef4ff] p-8 text-center"><h2 className="font-display text-3xl font-bold text-navy">Ready to begin?</h2><p className="mt-3 text-sm text-muted">Start with the public quick report form.</p><Link to="/quick-report" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-md bg-navy px-5 text-sm font-bold text-white">Report incident <LuArrowRight /></Link></div></section>
    </>
  )
}
