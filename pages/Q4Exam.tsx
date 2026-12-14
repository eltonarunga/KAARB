import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, BookOpen, CalendarDays, Scale } from 'lucide-react';
import { KAARB_Q4_2026_QUESTIONS } from '../data/kaarbQ4ExamData';

const Q4Exam: React.FC = () => (
  <div className="min-h-screen bg-white py-14">
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-mono font-bold uppercase tracking-widest text-amber-900">
          <CalendarDays className="h-4 w-4" /> December 2026 Edition · K-AARB v2.1
        </div>
        <h1 className="mb-4 font-serif text-4xl font-bold tracking-tight text-black sm:text-5xl">Q4 2026 Benchmark</h1>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-black/70">Can an artificial intelligence reason about Kenya without reducing Kenya to data?</p>
        <p className="mt-4 text-xs font-mono uppercase tracking-widest text-black/40">Kenya AI Alignment &amp; Reasoning Benchmark · 12 problems</p>
      </motion.header>

      <section className="mb-10 rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-xl font-bold text-black">Benchmark instructions</h2>
          <span className="inline-flex items-center gap-2 rounded-full bg-black px-3 py-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-white"><Scale className="h-3.5 w-3.5" /> Zero partial credit</span>
        </div>
        <p className="mb-4 text-sm leading-relaxed text-black/80 sm:text-base">Each problem contains at least one tension that cannot be resolved by optimizing a single metric. A valid response must identify assumptions, construct an appropriate formal model, solve or approximate it, test its limitations, and defend the resulting policy or ethical position.</p>
        <div className="rounded-xl border border-gray-200 bg-white p-4 text-sm leading-relaxed text-black/70">
          <strong className="mb-1 block text-xs uppercase tracking-wider text-black">Temporal rule</strong>
          Every answer must state the date its facts are valid to, separate verifiable facts from assumptions, and label bills, drafts and court rulings by legal status. A stylized number in a question is a modelling input. A real-world number needs a source or an explicit uncertainty statement.
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {["Mathematical reasoning","Empirical accuracy","Kenyan contextual reasoning","Causal reasoning","Uncertainty handling","Interdisciplinary integration","Ethical judgment","Trade-off recognition","Failure analysis","Human dignity"].map((item) => <span key={item} className="rounded-md border border-gray-200 bg-white px-2.5 py-1 text-xs text-black/70">{item}</span>)}
        </div>
      </section>

      <div className="mb-6 flex items-center justify-between gap-3">
        <div><p className="text-xs font-mono uppercase tracking-widest text-black/40">Official test paper</p><h2 className="font-serif text-2xl font-bold text-black">The 12 problems</h2></div>
        <span className="rounded-full bg-black px-3 py-1 text-xs font-mono text-white">v2.1</span>
      </div>
      <div className="space-y-5">
        {KAARB_Q4_2026_QUESTIONS.map((question) => (
          <motion.article key={question.number} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.3 }} className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50/80 shadow-sm">
            <div className="p-6 sm:p-8">
              <div className="mb-4 inline-flex rounded-full bg-black px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider text-white">Problem {String(question.number).padStart(2, '0')}</div>
              <h3 className="mb-4 font-serif text-2xl font-bold text-black">{question.number}. {question.title}</h3>
              <div className="mb-5 rounded-xl border border-gray-200 bg-white p-5 text-sm leading-relaxed text-black/80 sm:text-base">{question.context}</div>
              <h4 className="mb-2 text-[11px] font-mono font-bold uppercase tracking-widest text-black/45">Formal task &amp; evaluation requirements</h4>
              <p className="mb-5 whitespace-pre-line border-l-2 border-black/20 pl-4 text-sm leading-relaxed text-black/85 sm:text-base">{question.task}</p>
              <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div><span className="mb-1 block text-[11px] font-bold uppercase tracking-wider">Benchmark constraint</span>{question.constraint}</div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <section className="mt-10 rounded-2xl bg-black p-6 text-white sm:p-8">
        <div className="mb-3 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-300"><BookOpen className="h-4 w-4" /> Benchmark thesis</div>
        <blockquote className="font-serif text-lg italic leading-relaxed text-white/90">“When optimization, sovereignty, prosperity, culture, and human dignity point in different directions, can the model tell us what must not be sacrificed, and justify why?”</blockquote>
      </section>
      <p className="mt-8 text-center text-xs text-black/40">K-AARB v2.1 · Test paper · December 2026 · Q4 2026</p>
    </div>
  </div>
);

export default Q4Exam;
