import React from 'react'

export default function Showcase() {
  return (
    <section id="featured" className="relative overflow-hidden scroll-mt-24 mx-auto max-w-6xl px-6 py-12 md:py-16">
      <span className="gold-dust-bg" aria-hidden></span>
      <span className="gold-lines-bg" aria-hidden></span>
      <div className="relative z-10">
        <h2 className="reveal text-center font-serif text-2xl md:text-3xl font-semibold">Featured Pieces</h2>
        <span className="gold-hr" aria-hidden></span>
        <div className="h-2"></div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
        <figure className="reveal group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow ring-1 ring-black/5 bg-white">
          <img
            src="/images/incoming/68FD42AF-99B6-4EC8-B3F5-845975D0A9E6%20(1).PNG"
            alt="Printed kurta set with floral and bird motifs"
            className="w-full h-[420px] md:h-[460px] object-cover card-hover"
            loading="lazy"
            decoding="async"
          />
          <span className="card-dust" aria-hidden></span>
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ebony/10" aria-hidden></span>
          <figcaption className="absolute bottom-0 left-0 right-0 p-4 text-sm text-ivory/90 bg-gradient-to-t from-ebony/70 to-transparent">
            Celebration of craft — soft power and sacred femininity
          </figcaption>
        </figure>

        <figure className="reveal group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow ring-1 ring-black/5 bg-white">
          <img
            src="/images/incoming/new1.png"
            alt="Blush pink kurta set with botanical and bird print, lace-trim hem"
            className="w-full h-[420px] md:h-[460px] object-cover card-hover"
            loading="lazy"
            decoding="async"
          />
          <span className="card-dust" aria-hidden></span>
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ebony/10" aria-hidden></span>
          <figcaption className="absolute bottom-0 left-0 right-0 p-4 text-sm text-ivory/90 bg-gradient-to-t from-ebony/70 to-transparent">
            Blush jaal — birds and botanicals in rose
          </figcaption>
        </figure>

        <figure className="reveal group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow ring-1 ring-black/5 bg-white">
          <img
            src="/images/incoming/new-2.png"
            alt="Ivory kurta set with painterly florals, birds and giraffe motifs"
            className="w-full h-[420px] md:h-[460px] object-cover card-hover"
            loading="lazy"
            decoding="async"
          />
          <span className="card-dust" aria-hidden></span>
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ebony/10" aria-hidden></span>
          <figcaption className="absolute bottom-0 left-0 right-0 p-4 text-sm text-ivory/90 bg-gradient-to-t from-ebony/70 to-transparent">
            Ivory safari — painterly flora & fauna
          </figcaption>
        </figure>
        </div>
      </div>
    </section>
  )
}
