'use client'

import { useEffect, useState } from 'react'
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiDownload, FiArrowRight } from 'react-icons/fi'
import { profile } from '@/data/profile'

export default function Hero() {
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopNum, setLoopNum] = useState(0)
  const [typingSpeed, setTypingSpeed] = useState(150)

  const titles = [
    'Full Stack Developer',
    'UI/UX Designer',
    'Cybersecurity Expert',
    'Problem Solver'
  ]

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % titles.length
      const fullText = titles[i]

      setDisplayText(
        isDeleting
          ? fullText.substring(0, displayText.length - 1)
          : fullText.substring(0, displayText.length + 1)
      )

      setTypingSpeed(isDeleting ? 50 : 150)

      if (!isDeleting && displayText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000)
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false)
        setLoopNum(loopNum + 1)
      }
    }

    const timer = setTimeout(handleTyping, typingSpeed)
    return () => clearTimeout(timer)
  }, [displayText, isDeleting, loopNum, typingSpeed])

  const socialLinks = [
    { icon: FiGithub, href: profile.social.github, label: 'GitHub' },
    { icon: FiLinkedin, href: profile.social.linkedin, label: 'LinkedIn' },
    { icon: FiTwitter, href: profile.social.twitter, label: 'Twitter' },
    { icon: FiMail, href: `mailto:${profile.social.email}`, label: 'Email' },
  ]

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-900"
    >
      <div className="absolute inset-0 grid-background opacity-20"></div>
      
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-slow animation-delay-400"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8">
            <div className="space-y-2">
              <p className="text-primary font-mono text-lg">
                {'<'} Hello World {'/>'} 
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-cyberpunk font-bold">
                <span className="text-white">I'm </span>
                <span className="text-neon-cyan">{profile.name.split(' ')[0]}</span>
                <br />
                <span className="text-neon-magenta">{profile.name.split(' ')[1]}</span>
              </h1>
            </div>

            <div className="h-12 flex items-center">
              <h2 className="text-2xl sm:text-3xl font-mono text-gray-300">
                {displayText}
                <span className="animate-pulse text-primary">|</span>
              </h2>
            </div>

            <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
              {profile.bio}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {Object.entries(profile.stats).map(([key, value]) => (
                <div key={key} className="text-center p-4 bg-dark-800/50 rounded-lg border border-primary/20 hover:border-primary/50 transition-all">
                  <div className="text-2xl font-cyberpunk text-primary">{value}</div>
                  <div className="text-sm text-gray-400 uppercase font-mono mt-1">{key}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#projects"
                className="
                  group px-8 py-4 bg-primary text-dark-900 font-cyberpunk
                  uppercase tracking-wider rounded hover:shadow-neon-cyan
                  transition-all duration-300 flex items-center gap-2
                "
              >
                View My Work
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/resume.pdf"
                download
                className="
                  px-8 py-4 border-2 border-primary text-primary font-cyberpunk
                  uppercase tracking-wider rounded hover:bg-primary hover:text-dark-900
                  transition-all duration-300 flex items-center gap-2
                  shadow-neon-cyan-sm hover:shadow-neon-cyan
                "
              >
                <FiDownload />
                Download CV
              </a>
            </div>

            <div className="flex gap-4 pt-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="
                    p-3 border-2 border-primary/30 text-primary rounded-lg
                    hover:border-primary hover:bg-primary/10 hover:shadow-neon-cyan-sm
                    transition-all duration-300 group
                  "
                >
                  <Icon className="group-hover:scale-110 transition-transform" size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex justify-center items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl"></div>
              
              <div className="relative w-96 h-96 rounded-full border-4 border-primary/30 flex items-center justify-center overflow-hidden group">
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary border-r-secondary animate-spin" style={{ animationDuration: '3s' }}></div>
                
                <div className="w-80 h-80 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center backdrop-blur-sm">
                  <div className="text-9xl font-cyberpunk text-primary/50 group-hover:text-primary transition-colors">
                    {profile.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>

                <div className="absolute top-10 right-10 p-4 bg-dark-800/80 rounded-lg border border-primary/50 shadow-neon-cyan-sm animate-float">
                  <FiGithub size={24} className="text-primary" />
                </div>
                <div className="absolute bottom-10 left-10 p-4 bg-dark-800/80 rounded-lg border border-secondary/50 shadow-neon-magenta-sm animate-float animation-delay-200">
                  <FiLinkedin size={24} className="text-secondary" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}