import React from 'react'
export default function Hero(){
  return (
    <section className="bg-gradient-to-r from-indigo-600 to-sky-500 text-white py-20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Bring Figma to life — pixel perfect</h1>
        <p className="max-w-2xl mx-auto mb-6 opacity-90">Starter implementation for the GDG DJSCE tech task.</p>
        <div className="flex justify-center gap-3">
          <a href="/services" className="bg-white/20 px-5 py-2 rounded-md hover:bg-white/30">Explore</a>
          <a href="/about" className="border border-white/30 px-5 py-2 rounded-md">Learn more</a>
        </div>
      </div>
    </section>
  )
}
