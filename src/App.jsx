import React, { useEffect } from 'react'

import Hero from './components/Hero'
import About from './components/About'
import Founder from './components/Founder'
import Connect from './components/Connect'
import Showcase from './components/Showcase'
import Header from './components/Header'
import { initAnimations } from './animations'

export default function App() {
  useEffect(() => {
    initAnimations()
  }, [])
  return (
    <div className="min-h-screen bg-ivory text-ebony">
      <Header />
      <main>
        <Hero />
        <About />
        <Showcase />
        <Founder />
        <Connect />
      </main>
      <footer className="border-t border-neutral-200 py-6 text-center text-sm text-neutral-600">
        <span className="font-serif tracking-wider2">Dua by Divya Gupta</span> · © {new Date().getFullYear()}
      </footer>
    </div>
  )}
