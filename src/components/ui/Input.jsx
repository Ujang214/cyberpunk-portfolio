export default function Input({ 
  label, 
  type = 'text', 
  placeholder, 
  error,
  icon: Icon,
  className = '',
  ...props 
}) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-mono text-primary mb-2 uppercase tracking-wider">
          {label}
        </label>
      )}
      
      <div className="relative">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/50">
            <Icon size={20} />
          </div>
        )}
        
        <input
          type={type}
          placeholder={placeholder}
          className={`
            w-full px-4 py-3 bg-dark-800/50 border-2 border-primary/30
            rounded-lg text-white placeholder-gray-500
            focus:outline-none focus:border-primary focus:shadow-neon-cyan-sm
            transition-all duration-300 font-mono
            ${Icon ? 'pl-12' : ''}
            ${error ? 'border-red-500' : ''}
          `}
          {...props}
        />
      </div>
      
      {error && (
        <p className="text-red-500 text-sm mt-2 font-mono">{error}</p>
      )}
    </div>
  )
}