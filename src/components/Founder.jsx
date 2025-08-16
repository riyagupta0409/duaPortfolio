import React from 'react'

export default function Founder() {
  return (
    <section id="founder" className="relative overflow-hidden scroll-mt-24 mx-auto max-w-4xl px-6 py-16 md:py-20">
      <span className="gold-dust-bg" aria-hidden></span>
      <span className="gold-lines-bg" aria-hidden></span>
      <div className="relative z-10 text-center">
        <h2 className="reveal font-serif text-3xl md:text-4xl font-semibold">By Divya Gupta</h2>
        <span className="gold-hr" aria-hidden></span>
        <p className="reveal mt-3 uppercase tracking-wider text-[12px] text-gold/90">Founder & Creative Director</p>

        <p className="reveal mt-6 text-neutral-700">
          Imagined by designer Divya Gupta — a devotion to Indian craftsmanship and cultural poetry.
        </p>
        <p className="reveal mt-4 font-serif italic text-ebony">
          “Every silhouette is a quiet prayer — crafted slowly, mindfully, and beautifully.”
        </p>

        {/* CTA removed per request */}
      </div>
    </section>
  )
}
