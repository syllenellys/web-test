import React from 'react'
import Timeline from './components/Timeline.jsx'
import BirdLogo from './components/BirdLogo.jsx'

const items = [
  { year: 2009, title: 'Origin of the concept', text: 'Rovio executives brainstorm a physics-based puzzle game featuring projectiles and critters.' },
  { year: 2010, title: 'First game launches', text: 'Angry Birds hits iOS and rapidly becomes a global phenomenon across platforms.' },
  { year: 2011, title: 'Franchise expansion', text: 'Spin-offs, merchandising, and animated shorts begin to appear.' },
  { year: 2012, title: 'Angry Birds Space', text: 'New gravity mechanics delight players and expand the universe.' },
  { year: 2015, title: 'Angry Birds 2', text: 'A refreshed sequel with updated visuals and new birds.' },
  { year: 2020, title: 'Legacy and community', text: 'Classic levels remain playable; community events and merch thrive.' },
]

export default function App() {
  const timelineItems = items
  return (
    <div className="page">
      <header className="site-header">
        <div className="brand">
          <BirdLogo />
          <span className="brand-name">Angry Birds History</span>
        </div>
        <nav className="nav">
          <a href="#timeline" aria-label="Go to timeline">Timeline</a>
        </nav>
      </header>

      <section className="hero" aria-label="Hero">
        <div className="hero-content">
          <div className="hero-icon">
            <BirdLogo width={64} height={64} />
          </div>
          <h1>The History of Angry Birds</h1>
          <p>A playful journey through the iconic physics‑based puzzle franchise, from its origins to the present era.</p>
          <a className="cta" href="#timeline">Explore Timeline</a>
        </div>
        <svg className="hero-squiggle" viewBox="0 0 800 200" preserveAspectRatio="none" aria-label="decor" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,120 C120,180 260,60 400,110 C540,160 640,40 800,120 L800,200 L0,200 Z" fill="rgba(255, 125, 0, 0.25)"/>
        </svg>
      </section>

      <main id="timeline" className="content-wrap" aria-label="Timeline of history">
        <Timeline items={timelineItems} />
      </main>

      <footer className="site-footer" aria-label="Footer">
        <p>Design inspired by the Angry Birds franchise aesthetics. This is a fan-made demo for learning purposes.</p>
      </footer>
    </div>
  )
}
