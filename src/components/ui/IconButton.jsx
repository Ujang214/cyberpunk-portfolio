export default function IconButton({ 
  icon: Icon, 
  variant = 'primary', 
  size = 'md',
  className = '',
  ...props 
}) {
  const variants = {
    primary: 'border-primary text-primary hover:bg-primary hover:text-dark-900 shadow-neon-cyan-sm',
    secondary: 'border-secondary text-secondary hover:bg-secondary hover:text-dark-900 shadow-neon-magenta-sm',
    ghost: 'border-white/20 text-white hover:border-primary hover:text-primary',
  }

  const sizes = {
    sm: 'p-2',
    md: 'p-3',
    lg: 'p-4',
  }

  return (
    <button 
      className={`
        rounded-lg border-2 bg-transparent transition-all duration-300
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      <Icon size={size === 'sm' ? 16 : size === 'md' ? 20 : 24} />
    </button>
  )
}