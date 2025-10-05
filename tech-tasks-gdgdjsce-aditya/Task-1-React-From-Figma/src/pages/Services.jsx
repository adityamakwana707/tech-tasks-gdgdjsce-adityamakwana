import React from 'react'
import Card from '../components/Card'

export default function Services(){
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-6">Figma Sections</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <Card title="Section A" body="Example from Figma." />
        <Card title="Section B" body="Example from Figma." />
        <Card title="Section C" body="Example from Figma." />
      </div>
    </div>
  )
}
