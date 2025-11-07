import React from 'react'
import { Database } from 'lucide-react'

const DatabaseSelector = ({ selected, onSelect, disabled = false }) => {
  const databases = [
    {
      id: 'postgres',
      name: 'PostgreSQL',
      description: 'Base de datos orientada a filas',
      icon: '🐘',
      gradient: 'from-sky-500 to-blue-600',
      bg: 'bg-sky-50',
      border: 'border-sky-600',
      text: 'text-sky-700'
    },
    {
      id: 'clickhouse',
      name: 'ClickHouse',
      description: 'Base de datos orientada a columnas',
      icon: '⚡',
      gradient: 'from-amber-500 to-orange-600',
      bg: 'bg-amber-50',
      border: 'border-amber-600',
      text: 'text-amber-700'
    },
  ]

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4">
        {databases.map((db) => (
          <button
            key={db.id}
            onClick={() => onSelect(db.id)}
            disabled={disabled}
            className={`
              group p-6 rounded-xl border-2 transition-all duration-300 relative overflow-hidden
              ${
                selected === db.id
                  ? `${db.border} ${db.bg} shadow-lg`
                  : 'border-slate-200 hover:border-slate-300 bg-white hover:shadow-md'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            <div className="relative z-10 flex items-center gap-5">
              <div className={`
                flex items-center justify-center w-14 h-14 rounded-xl text-2xl
                ${selected === db.id ? 'bg-slate-100 shadow-lg' : 'bg-slate-100'}
                transition-all duration-300
              `}
                style={selected === db.id ? {
                  background: db.id === 'postgres'
                    ? 'linear-gradient(to bottom right, rgb(14 165 233), rgb(37 99 235))'
                    : 'linear-gradient(to bottom right, rgb(245 158 11), rgb(234 88 12))'
                } : undefined}
              >
                {selected === db.id ? (
                  <Database className="w-7 h-7 text-white" />
                ) : (
                  <span>{db.icon}</span>
                )}
              </div>
              <div className="flex-1 text-left">
                <h3 className={`font-bold text-lg mb-1.5 ${
                  selected === db.id ? db.text : 'text-slate-800'
                }`}>
                  {db.name}
                </h3>
                <p className="text-sm text-slate-600">{db.description}</p>
              </div>
              {selected === db.id && (
                <div className="shrink-0">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center"
                    style={{
                      background: db.id === 'postgres'
                        ? 'linear-gradient(to bottom right, rgb(14 165 233), rgb(37 99 235))'
                        : 'linear-gradient(to bottom right, rgb(245 158 11), rgb(234 88 12))'
                    }}
                  >
                    <svg className="w-4 h-4 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default DatabaseSelector