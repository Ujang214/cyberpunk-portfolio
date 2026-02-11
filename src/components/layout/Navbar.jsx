'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { FiMenu, FiX } from 'react-icons/fi'
import { navigation } from '@/data/navigation'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = () => {
    setIsOpen(false)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-dark-900/95 backdrop-blur-md border-b border-primary/20 shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          <Link href="/" className="group">
            <h1 className="text-2xl md:text-3xl font-cyberpunk font-bold">
              <span className="text-neon-cyan group-hover:animate-pulse">{'<'}</span>
              <span className="text-white group-hover:text-primary transition-colors">AC</span>
              <span className="text-neon-cyan group-hover:animate-pulse">{'/>'}</span>
            </h1>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-4 py-2 text-sm font-mono uppercase tracking-wider text-gray-300 hover:text-primary transition-colors relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Link
              href="#contact"
              className="px-6 py-2 border-2 border-primary text-primary font-cyberpunk text-sm uppercase tracking-wider hover:bg-primary hover:text-dark-900 transition-all duration-300 rounded shadow-neon-cyan-sm hover:shadow-neon-cyan"
            >
              Let's Talk
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-primary hover:text-primary-light transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 py-4 space-y-2 bg-dark-800/95 backdrop-blur-md border-b border-primary/20">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={handleLinkClick}
              className="block px-4 py-3 text-sm font-mono uppercase tracking-wider text-gray-300 hover:text-primary hover:bg-primary/10 transition-all rounded border-l-2 border-transparent hover:border-primary"
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={handleLinkClick}
            className="block px-4 py-3 text-center border-2 border-primary text-primary font-cyberpunk text-sm uppercase tracking-wider hover:bg-primary hover:text-dark-900 transition-all duration-300 rounded mt-4"
          >
            Let's Talk
          </Link>
        </div>
      </div>
    </nav>
  )
}