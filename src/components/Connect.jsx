import React from 'react'

export default function Connect() {
  return (
    <section id="connect" className="relative isolate overflow-hidden scroll-mt-24 mx-auto max-w-4xl px-6 py-16 md:py-20">
      <span className="gold-dust-bg" aria-hidden></span>
      <span className="gold-lines-bg" aria-hidden></span>

      <div className="relative z-10">
        <h2 className="reveal text-center font-serif text-3xl md:text-4xl font-semibold">Connect</h2>
        <span className="gold-hr" aria-hidden></span>

        <div className="reveal mt-8 rounded-2xl bg-white ring-1 ring-black/5 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-neutral-100/60">
            {/* Instagram */}
            <div className="p-5 md:p-6 flex items-start gap-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold ring-1 ring-gold/30">
                {/* Instagram icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.2 2.4.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.5.4 1.2.4 2.4.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.9-.4 2.4-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.5.2-1.2.4-2.4.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.2-2.4-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.5-.4-1.2-.4-2.4C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.9.4-2.4.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.5-.2 1.2-.4 2.4-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.8.1-1 .1-1.6.2-1.9.3-.5.2-.8.4-1.1.7-.3.3-.5.6-.7 1.1-.1.3-.2.9-.3 1.9-.1 1.3-.1 1.7-.1 4.8s0 3.5.1 4.8c.1 1 .2 1.6.3 1.9.2.5.4.8.7 1.1.3.3.6.5 1.1.7.3.1.9.2 1.9.3 1.3.1 1.7.1 4.8.1s3.5 0 4.8-.1c1-.1 1.6-.2 1.9-.3.5-.2.8-.4 1.1-.7.3-.3.5-.6.7-1.1.1-.3.2-.9.3-1.9.1-1.3.1-1.7.1-4.8s0-3.5-.1-4.8c-.1-1-.2-1.6-.3-1.9-.2-.5-.4-.8-.7-1.1-.3-.3-.6-.5-1.1-.7-.3-.1-.9-.2-1.9-.3-1.3-.1-1.7-.1-4.8-.1zM12 6.8a5.2 5.2 0 1 1 0 10.4 5.2 5.2 0 0 1 0-10.4zm0 1.8a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8zm5.4-2a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0z"/>
                </svg>
              </span>
              <div>
                <div className="text-xs uppercase tracking-wider text-neutral-500">Instagram</div>
                <a className="mt-1 inline-block text-ebony underline decoration-gold/50 underline-offset-4 hover:text-gold" href="https://instagram.com/duabydivyagupta" target="_blank" rel="noreferrer">@duabydivyagupta</a>
              </div>
            </div>

            {/* Email */}
            <div className="p-5 md:p-6 flex items-start gap-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold ring-1 ring-gold/30">
                {/* Mail icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 2v.01L12 12 4 6.01V6h16zM4 18V8.24l8 5.33 8-5.33V18H4z"/>
                </svg>
              </span>
              <div>
                <div className="text-xs uppercase tracking-wider text-neutral-500">Email</div>
                <a className="mt-1 inline-block text-ebony underline decoration-gold/50 underline-offset-4 hover:text-gold" href="mailto:duabydivyagupta@gmail.com">duabydivyagupta@gmail.com</a>
              </div>
            </div>

            {/* Phone */}
            <div className="p-5 md:p-6 flex items-start gap-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold ring-1 ring-gold/30">
                {/* Phone icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M6.6 10.8c1.4 2.7 3.9 5.1 6.6 6.6l1.9-1.9c.3-.3.7-.4 1.1-.3 1.2.4 2.6.6 3.9.6.6 0 1 .4 1 .9V20c0 .6-.4 1-1 1C10.9 21 3 13.1 3 3.9 3 3.4 3.4 3 4 3h2.2c.5 0 .9.4.9 1 0 1.3.2 2.7.6 3.9.1.4 0 .8-.3 1.1l-1.8 1.8z"/>
                </svg>
              </span>
              <div>
                <div className="text-xs uppercase tracking-wider text-neutral-500">Phone</div>
                <a className="mt-1 inline-block text-ebony underline decoration-gold/50 underline-offset-4 hover:text-gold" href="tel:+917404360493">+91-7404360493</a>
              </div>
            </div>

            {/* Address */}
            <div className="p-5 md:p-6 flex items-start gap-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold ring-1 ring-gold/30">
                {/* Location icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M12 2C8.7 2 6 4.7 6 8c0 4.5 6 12 6 12s6-7.5 6-12c0-3.3-2.7-6-6-6zm0 8.2a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4z"/>
                </svg>
              </span>
              <div>
                <div className="text-xs uppercase tracking-wider text-neutral-500">Address</div>
                <p className="mt-1 text-ebony">Model Town, Panipat, Haryana</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
