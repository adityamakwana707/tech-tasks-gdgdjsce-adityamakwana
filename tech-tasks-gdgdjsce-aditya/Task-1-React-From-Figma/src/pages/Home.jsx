import React from 'react'
import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Home(){
  return (
    <div>
      <Hero />
      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
        <Card title="Pixel-Perfect" body="Reusable components & spacing match." />
        <Card title="Responsive" body="Mobile-first with Tailwind utilities." />
        <Card title="Optimized" body="Images & performance tweaks." />
      </section>
    </div>
  )
}
