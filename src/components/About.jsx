import React from 'react'

export default function About() {
  return (
    <section id="about" className="relative isolate overflow-hidden scroll-mt-24 mx-auto max-w-6xl px-6 py-20 md:py-24">
      <span className="gold-dust-bg" aria-hidden></span>
      <span className="gold-lines-bg" aria-hidden></span>
      <div className="relative z-10 grid md:grid-cols-2 gap-10 md:gap-14 items-start">
        <div>
          <h2 className="reveal font-serif text-3xl md:text-4xl font-semibold tracking-wide">About</h2>
          <span className="gold-hr gold-hr-left" aria-hidden></span>
          <div className="reveal mt-6 space-y-6 text-lg text-ebony md:max-w-prose leading-relaxed">
            <p>
              Dua is a deeply personal journey of expression and devotion, imagined by designer Divya Gupta. Rooted in Indian craftsmanship
              and cultural poetry, each piece is designed not just to be worn, but to be felt. A celebration of soft power, sacred femininity,
              and heritage reimagined—Dua is your quiet statement of grace.
            </p>
            <p>
              Every collection is a reflection of prayers whispered in fabric—crafted slowly, mindfully, and beautifully.
            </p>
            <p className="font-serif italic text-ebony border-l-2 border-gold/60 pl-4">
              Wear your story. Wrap yourself in a prayer.<br />
              This is Dua.
            </p>
          </div>
        </div>
        <div className="reveal">
          <div className="relative overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5 bg-white">
            <img
              src="/images/incoming/new-3.jpg"
              alt="Dua by Divya Gupta garment"
              className="w-full h-[420px] md:h-[480px] object-cover card-hover"
              loading="lazy"
              decoding="async"
            />
            <span className="card-dust" aria-hidden></span>
          </div>
        </div>
      </div>
    </section>
  )
}
