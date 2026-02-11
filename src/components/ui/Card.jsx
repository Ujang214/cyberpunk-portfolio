export default function Card({ children, className = '', variant = 'default', hover = true }) {
  const variants = {
    default: 'bg-dark-800/50 border-primary/30',
    neon: 'bg-dark-800/50 border-primary shadow-neon-cyan-sm',
    glass: 'glass border-white/10',
    gradient: 'bg-gradient-to-br from-dark-800 to-dark-700 border-primary/50',
  }

  const hoverEffect = hover ? 'hover:border-primary hover:shadow-neon-cyan-sm transition-all duration-300' : ''

  return (
    <div className={`
      rounded-lg border-2 p-6 backdrop-blur-sm
      ${variants[variant]}
      ${hoverEffect}
      ${className}
    `}>
      {children}
    </div>
  )
}