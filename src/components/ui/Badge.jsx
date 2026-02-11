export default function Badge({ children, variant = 'primary', size = 'md', className = '' }) {
  const variants = {
    primary: 'bg-primary/10 text-primary border-primary/50',
    secondary: 'bg-secondary/10 text-secondary border-secondary/50',
    accent: 'bg-accent/10 text-accent border-accent/50',
    gray: 'bg-gray-800/50 text-gray-300 border-gray-600/50',
  }

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  }

  return (
    <span className={`
      inline-flex items-center rounded-full border font-mono uppercase tracking-wider
      ${variants[variant]}
      ${sizes[size]}
      ${className}
    `}>
      {children}
    </span>
  )
}