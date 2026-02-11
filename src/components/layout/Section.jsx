export default function Section({ 
  id, 
  children, 
  className = '',
  title,
  subtitle,
  background = 'default'
}) {
  const backgrounds = {
    default: 'bg-dark-900',
    grid: 'bg-dark-900 grid-background',
    gradient: 'bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900',
  }

  return (
    <section 
      id={id}
      className={`
        py-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center
        ${backgrounds[background]}
        ${className}
      `}
    >
      <div className="max-w-7xl mx-auto w-full">
        {title && (
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-cyberpunk text-neon-cyan mb-4">
              {title}
            </h2>
            {subtitle && (
              <p className="text-lg md:text-xl text-gray-400 font-mono max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
            <div className="w-24 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto mt-6"></div>
          </div>
        )}
        
        {children}
      </div>
    </section>
  )
}