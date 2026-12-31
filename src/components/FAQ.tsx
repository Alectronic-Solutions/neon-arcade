import { faqItems } from '@/data/arcade'

export default function FAQ() {
  return (
    <section id="faq" className="wrap grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
      <h2 className="h2">Before you book</h2>
      <div>
        {faqItems.map((item) => (
          <details key={item.question} className="group border-t border-white/20 last:border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold leading-snug [&::-webkit-details-marker]:hidden">
              {item.question}
              <span aria-hidden="true" className="font-mono text-2xl leading-none text-neon-cyan transition-transform duration-200 group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-prose pb-6 leading-relaxed text-arcade-soft">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
