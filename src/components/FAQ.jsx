import { useState } from 'react';
import Reveal from './Reveal';
import { FAQS } from '../data/content';

const FAQ_LD = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
export default function FAQ({ title = 'What business leaders ask first.' }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-paper py-24" aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }} />
      <div className="shell grid gap-14 lg:grid-cols-[1fr_1.6fr]">
        <Reveal><p className="eyebrow">Questions</p><h2 id="faq-title" className="h-section mt-4 text-navy">{title}</h2></Reveal>
        <Reveal delay={100} className="divide-y divide-navy/10 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-soft">
          {FAQS.map(([q, a], i) => (
            <div key={q}>
              <h3><button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-semibold text-navy">{q}<span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-navy/20 transition-transform duration-300 ${open === i ? 'rotate-45 border-gold text-gold' : ''}`} aria-hidden="true">+</span></button></h3>
              <div className={`grid transition-all duration-500 ${open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><p className="overflow-hidden px-6 leading-relaxed text-mist"><span className="block pb-5">{a}</span></p></div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
