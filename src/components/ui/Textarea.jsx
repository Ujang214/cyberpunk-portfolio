export default function Textarea({ 
  label, 
  placeholder, 
  error,
  rows = 4,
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
      
      <textarea
        rows={rows}
        placeholder={placeholder}
        className={`
          w-full px-4 py-3 bg-dark-800/50 border-2 border-primary/30
          rounded-lg text-white placeholder-gray-500
          focus:outline-none focus:border-primary focus:shadow-neon-cyan-sm
          transition-all duration-300 font-mono resize-none
          ${error ? 'border-red-500' : ''}
        `}
        {...props}
      />
      
      {error && (
        <p className="text-red-500 text-sm mt-2 font-mono">{error}</p>
      )}
    </div>
  )
}