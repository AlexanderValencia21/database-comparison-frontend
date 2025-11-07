import React from 'react'
import { Clock, Database, CheckCircle, XCircle, Table } from 'lucide-react'

const ResultsTable = ({ result }) => {
  if (!result) {
    return (
      <div className="p-16 text-center border-2 border-dashed rounded-2xl bg-slate-50/50 border-slate-300">
        <Table className="w-16 h-16 mx-auto mb-4 text-slate-300" />
        <p className="font-medium text-slate-500">
          Ejecuta una consulta para ver los resultados
        </p>
      </div>
    )
  }

  const isSuccess = result.status === 'success'
  const dbColors = {
    postgres: { bg: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-700', icon: 'text-sky-600' },
    clickhouse: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', icon: 'text-amber-600' }
  }
  const colors = dbColors[result.database] || dbColors.postgres

  return (
    <div className="space-y-6">
      <div className={`p-6 ${colors.bg} border ${colors.border} rounded-2xl`}>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 bg-white rounded-lg ${colors.border} border`}>
              <Database className={`w-5 h-5 ${colors.icon}`} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium mb-0.5">Base de datos</p>
              <p className={`font-bold ${colors.text} capitalize text-sm`}>
                {result.database === 'postgres' ? 'PostgreSQL' : 'ClickHouse'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-white border rounded-lg border-emerald-200">
              <Clock className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium mb-0.5">Tiempo de ejecución</p>
              <p className="font-mono text-sm font-bold text-emerald-700">
                {result.execution_time.toFixed(4)}s
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-white border rounded-lg border-violet-200">
              <Table className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium mb-0.5">Filas</p>
              <p className="text-sm font-bold text-violet-700">{result.row_count.toLocaleString()}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className={`p-2 bg-white rounded-lg border ${isSuccess ? 'border-emerald-200' : 'border-red-200'}`}>
              {isSuccess ? (
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600" />
              )}
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium mb-0.5">Estado</p>
              <p
                className={`font-bold text-sm ${
                  isSuccess ? 'text-emerald-600' : 'text-red-600'
                }`}
              >
                {isSuccess ? 'Éxito' : 'Error'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {!isSuccess && result.error && (
        <div className="p-6 border-2 border-red-200 rounded-2xl bg-red-50/80">
          <h3 className="flex items-center gap-2 mb-3 font-bold text-red-900">
            <XCircle className="w-5 h-5" />
            Error:
          </h3>
          <p className="p-4 font-mono text-sm leading-relaxed text-red-700 rounded-lg bg-white/50">{result.error}</p>
        </div>
      )}

      {isSuccess && result.data.length > 0 && (
        <div className="overflow-hidden bg-white border shadow-sm border-slate-200 rounded-2xl">
          <div className="overflow-x-auto overflow-y-auto max-h-[500px]">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className={`sticky top-0 ${colors.bg} shadow-sm backdrop-blur-sm`}>
                <tr>
                  {result.columns.map((column, index) => (
                    <th
                      key={index}
                      className={`px-5 py-3.5 text-xs font-bold tracking-wider text-left ${colors.text} uppercase`}
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-100">
                {result.data.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className="transition-colors hover:bg-slate-50"
                  >
                    {result.columns.map((column, colIndex) => (
                      <td
                        key={colIndex}
                        className="px-5 py-3 font-mono text-sm text-slate-700 whitespace-nowrap"
                      >
                        {row[column] !== null && row[column] !== undefined
                          ? typeof row[column] === 'number'
                            ? row[column].toLocaleString()
                            : String(row[column])
                          : '-'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={`px-6 py-4 ${colors.bg} border-t ${colors.border} flex items-center justify-between`}>
            <p className="text-sm font-medium text-slate-600">
              Total de resultados: {result.data.length.toLocaleString()} filas
            </p>
            <p className="text-sm text-slate-500">
              {result.columns.length} columnas
            </p>
          </div>
        </div>
      )}
      {isSuccess && result.data.length === 0 && (
        <div className="p-12 text-center border-2 border-dashed rounded-2xl bg-slate-50/50 border-slate-300">
          <Table className="w-12 h-12 mx-auto mb-3 text-slate-300" />
          <p className="font-medium text-slate-500">La consulta no devolvió resultados</p>
        </div>
      )}
    </div>
  )
}

export default ResultsTable