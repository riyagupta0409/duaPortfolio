import React, { useEffect, useState } from 'react'

export default function Header() {
  const links = [
    { id: 'about', label: 'About' },
    { id: 'featured', label: 'Featured' },
    { id: 'founder', label: 'Founder' },
    { id: 'connect', label: 'Connect' },
  ]

  const [active, setActive] = useState('')
  const [elevated, setElevated] = useState(false)
  const [overHero, setOverHero] = useState(true)

  useEffect(() => {
    const ids = links.map(l => l.id)
    const sections = ids
      .map(id => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      entries => {
        // Pick the most visible section in viewport
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActive(visible.target.id)
      },
      { root: null, rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    )

    sections.forEach(sec => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Detect if we're over the hero image (#top)
  useEffect(() => {
    const hero = document.getElementById('top')
    if (!hero) return
    const heroObs = new IntersectionObserver(
      ([entry]) => {
        setOverHero(entry.isIntersecting)
      },
      { root: null, threshold: 0.2 }
    )
    heroObs.observe(hero)
    return () => heroObs.disconnect()
  }, [])

  return (
    <header className={
      `site-header fixed top-0 left-0 right-0 z-50 border-b ` +
      (
        overHero
          ? 'bg-transparent border-transparent'
          : `bg-ivory/75 supports-[backdrop-filter]:bg-ivory/55 backdrop-blur ${
              elevated ? 'border-neutral-200/80 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.35)]' : 'border-neutral-200/60'
            }`
      )
    }>
      <div className="mx-auto max-w-6xl px-6">
        <div className="h-16 flex items-center justify-center nav-reveal">
          <nav className="flex items-center justify-center gap-7 text-[16px] lg:text-[17px]">
            {links.map(l => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={`nav-link font-serif font-medium antialiased tracking-[0.08em] ${overHero ? 'text-ivory' : 'text-ebony'}`}
                aria-current={active === l.id ? 'true' : 'false'}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
