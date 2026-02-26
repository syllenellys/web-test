import React from 'react'

export default function Timeline({ items }) {
  return (
    <section className="timeline" aria-label="History timeline">
      {items.map((it, idx) => (
        <div key={idx} className={`timeline-item ${idx % 2 === 0 ? 'left' : 'right'}`}>
          <div className="content card">
            <div className="year">{it.year}</div>
            <h3 className="title">{it.title}</h3>
            <p className="text">{it.text}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
