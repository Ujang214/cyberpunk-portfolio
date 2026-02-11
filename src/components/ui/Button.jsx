export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-dark-900 shadow-neon-cyan-sm hover:shadow-neon-cyan',
    secondary: 'bg-transparent border-2 border-secondary text-secondary hover:bg-secondary hover:text-dark-900 shadow-neon-magenta-sm hover:shadow-neon-magenta',
    ghost: 'bg-transparent border border-white/20 text-white hover:border-primary hover:text-primary',
  }

  return (
    <button 
      className={`px-6 py-3 font-cyberpunk uppercase tracking-wider transition-all duration-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}