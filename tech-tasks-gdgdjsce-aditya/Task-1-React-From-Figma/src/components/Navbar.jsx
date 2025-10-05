import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <header className="bg-white/90 backdrop-blur-sm shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">GDG DJSCE</Link>
        <nav className="space-x-4">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <Link to="/services" className="hover:text-indigo-600">Services</Link>
          <Link to="/about" className="hover:text-indigo-600">About</Link>
        </nav>
      </div>
    </header>
  )
}
