import React, { useState } from 'react'
import { Search, FileText } from 'lucide-react'

const QuerySelector = ({ queries, selected, onSelect, disabled = false }) => {
  const [filter, setFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const filteredQueries = queries.filter((query) => {
    const matchesSearch =
      query.name.toLowerCase().includes(filter.toLowerCase()) ||
      query.description.toLowerCase().includes(filter.toLowerCase())
    const matchesCategory =
      categoryFilter === 'all' || query.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const categories = [
    { id: 'all', name: 'Todas' },
    { id: 'normal', name: 'Normales' },
    { id: 'error', name: 'Error' },
    { id: 'complejo', name: 'Complejas' },
  ]
  const categoryStyles = {
    normal: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
    error: 'bg-rose-100 text-rose-700 border border-rose-200',
    complejo: 'bg-violet-100 text-violet-700 border border-violet-200',
  }

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute w-6 h-6 mb-2 transform -translate-y-1/2 pointer-events-none text-slate-400 left-4 top-1/2" />
        <input
          type="text"
          placeholder="Buscar consultas..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          disabled={disabled}
          className="w-full py-2 pl-12 pr-4 text-base transition-all border-2 shadow-sm border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-slate-50 disabled:text-slate-500 placeholder:text-slate-400 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategoryFilter(cat.id)}
            disabled={disabled}
            className={`
              px-5 py-3 rounded-lg font-medium transition-all text-sm
              ${
                categoryFilter === cat.id
                  ? 'bg-slate-800 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="overflow-hidden border border-slate-200 rounded-xl max-h-[450px] overflow-y-auto shadow-inner bg-slate-50">
        {filteredQueries.length === 0 ? (
          <div className="p-12 text-center bg-white">
            <FileText className="w-12 h-12 mx-auto mb-3 text-slate-300" />
            <p className="font-medium text-slate-500">No se encontraron consultas</p>
          </div>
        ) : (
          <div className="bg-white divide-y divide-slate-100">
            {filteredQueries.map((query) => (
              <button
                key={query.id}
                onClick={() => onSelect(query)}
                disabled={disabled}
                className={`
                  w-full p-6 text-left transition-all
                  ${selected?.id === query.id
                    ? 'bg-indigo-50 border-l-4 border-indigo-600'
                    : 'hover:bg-slate-50 border-l-4 border-transparent'
                  }
                  ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2.5">
                      <h3 className={`font-semibold text-base truncate ${
                        selected?.id === query.id ? 'text-indigo-900' : 'text-slate-800'
                      }`}>
                        {query.name}
                      </h3>
                      <span
                        className={`
                          px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap
                          ${categoryStyles[query.category]}
                        `}
                      >
                        {query.category}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600">{query.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-2">
        <p className="text-sm font-medium text-slate-500">
          Mostrando {filteredQueries.length} de {queries.length} consultas
        </p>
      </div>
    </div>
  )
}

export default QuerySelector