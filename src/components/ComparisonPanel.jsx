import React, { useState } from 'react'
import { ArrowRight, Zap, TrendingUp, Table as TableIcon, ChevronDown, ChevronUp, Clock } from 'lucide-react'

const ComparisonPanel = ({ postgresResult, clickhouseResult }) => {
  const [showPostgresData, setShowPostgresData] = useState(false)
  const [showClickhouseData, setShowClickhouseData] = useState(false)

  if (!postgresResult || !clickhouseResult) {
    return (
      <div className="p-16 text-center border-2 border-dashed border-slate-300 bg-slate-50/50 rounded-2xl">
        <TrendingUp className="w-16 h-16 mx-auto mb-4 text-slate-300" />
        <h3 className="mb-2 text-lg font-bold text-slate-700">
          Sin comparación disponible
        </h3>
        <p className="text-slate-500">
          Ejecuta la misma consulta en ambas bases de datos para ver la comparación
        </p>
      </div>
    )
  }

  const postgresTime = postgresResult.execution_time
  const clickhouseTime = clickhouseResult.execution_time
  const difference = Math.abs(postgresTime - clickhouseTime)
  const percentageDiff = ((difference / Math.max(postgresTime, clickhouseTime)) * 100).toFixed(2)
  const faster = postgresTime < clickhouseTime ? 'PostgreSQL' : 'ClickHouse'
  const speedupFactor = (Math.max(postgresTime, clickhouseTime) / Math.min(postgresTime, clickhouseTime)).toFixed(2)

  const ResultTable = ({ result, colorScheme }) => (
    <div className="overflow-x-auto">
      <div className="overflow-y-auto border shadow-inner border-slate-200 rounded-xl max-h-80">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className={`${colorScheme.headerBg} sticky top-0 shadow-sm`}>
            <tr>
              {result.columns.map((column, index) => (
                <th
                  key={index}
                  className={`px-5 py-3.5 text-left text-xs font-bold ${colorScheme.headerText} uppercase tracking-wider whitespace-nowrap`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-100">
            {result.data.slice(0, 100).map((row, rowIndex) => (
              <tr key={rowIndex} className="transition-colors hover:bg-slate-50">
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
      {result.data.length > 100 && (
        <p className="mt-3 text-xs font-medium text-center text-slate-500">
          Mostrando 100 de {result.data.length.toLocaleString()} resultados
        </p>
      )}
    </div>
  )

  return (
    <div className="space-y-8">
      <div className="pb-6 text-center border-b-2 border-slate-200">
        <h2 className="mb-3 text-2xl font-bold tracking-tight text-slate-900">
          Comparación de Rendimiento
        </h2>
        <p className="text-base font-medium text-slate-600">
          {postgresResult.query_name}
        </p>
      </div>
      <div className="p-8 border shadow-sm bg-linear-to-br from-slate-50 to-white border-slate-200 rounded-2xl">
        <h3 className="flex items-center gap-2 mb-6 text-lg font-bold text-slate-800">
          <Clock className="w-5 h-5 text-slate-600" />
          Tiempo de Ejecución
        </h3>
        <div className="space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full shadow-md bg-sky-600"></div>
                <span className="text-base font-bold text-slate-800">PostgreSQL</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-bold text-sky-700">
                  {postgresTime.toFixed(4)}
                </span>
                <span className="text-sm font-medium text-slate-500">segundos</span>
              </div>
            </div>
            <div className="w-full h-10 overflow-hidden border shadow-inner bg-slate-100 rounded-xl border-slate-200">
              <div
                className="flex items-center justify-end h-full px-4 transition-all duration-700 ease-out shadow-md bg-linear-to-r from-sky-500 to-blue-600"
                style={{
                  width: `${Math.max((postgresTime / Math.max(postgresTime, clickhouseTime)) * 100, 8)}%`,
                }}
              >
                <span className="text-xs font-bold text-white whitespace-nowrap">
                  {postgresResult.row_count.toLocaleString()} filas
                </span>
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full shadow-md bg-amber-600"></div>
                <span className="text-base font-bold text-slate-800">ClickHouse</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-bold text-amber-700">
                  {clickhouseTime.toFixed(4)}
                </span>
                <span className="text-sm font-medium text-slate-500">segundos</span>
              </div>
            </div>
            <div className="w-full h-10 overflow-hidden border shadow-inner bg-slate-100 rounded-xl border-slate-200">
              <div
                className="flex items-center justify-end h-full px-4 transition-all duration-700 ease-out shadow-md bg-linear-to-r from-amber-500 to-orange-600"
                style={{
                  width: `${Math.max((clickhouseTime / Math.max(postgresTime, clickhouseTime)) * 100, 8)}%`,
                }}
              >
                <span className="text-xs font-bold text-white whitespace-nowrap">
                  {clickhouseResult.row_count.toLocaleString()} filas
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="p-6 border shadow-lg bg-linear-to-br from-emerald-500 to-emerald-600 rounded-2xl border-emerald-400/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-white/20 rounded-lg backdrop-blur-sm">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-sm font-bold tracking-wide uppercase text-white/90">Más Rápida</h3>
          </div>
          <p className="mb-2 text-3xl font-bold text-white">{faster}</p>
          <p className="text-sm font-semibold text-emerald-50">
            {speedupFactor}x más rápida
          </p>
        </div>
        <div className="p-6 border shadow-lg bg-linear-to-br from-indigo-500 to-indigo-600 rounded-2xl border-indigo-400/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-white/20 rounded-lg backdrop-blur-sm">
              <ArrowRight className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-sm font-bold tracking-wide uppercase text-white/90">Diferencia</h3>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <p className="text-3xl font-bold text-white">
              {difference.toFixed(4)}
            </p>
            <span className="text-sm font-medium text-indigo-100">seg</span>
          </div>
          <p className="text-sm font-semibold text-indigo-50">
            {percentageDiff}% más rápida
          </p>
        </div>
        <div className="p-6 border shadow-lg bg-linear-to-br from-violet-500 to-violet-600 rounded-2xl border-violet-400/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-white/20 rounded-lg backdrop-blur-sm">
              <TableIcon className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-sm font-bold tracking-wide uppercase text-white/90">Registros</h3>
          </div>
          <p className="mb-2 text-3xl font-bold text-white">
            {postgresResult.row_count.toLocaleString()}
          </p>
          <p className="text-sm font-semibold text-violet-50">
            filas procesadas
          </p>
        </div>
      </div>
      <div className="p-8 border shadow-sm bg-linear-to-br from-slate-50 to-white border-slate-200 rounded-2xl">
        <h3 className="mb-6 text-lg font-bold text-slate-800">
          Análisis Detallado
        </h3>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="p-6 border-2 border-sky-200 rounded-xl bg-sky-50/50">
            <h4 className="flex items-center gap-2.5 mb-5 text-base font-bold text-sky-900">
              <div className="w-2.5 h-2.5 bg-sky-600 rounded-full shadow-md"></div>
              PostgreSQL
              <span className="text-xs font-medium text-sky-600 bg-sky-100 px-2.5 py-1 rounded-full ml-auto">Orientada a Filas</span>
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-sky-200/50">
                <span className="text-sm font-medium text-slate-600">Tiempo:</span>
                <span className="font-mono font-bold text-sky-700">{postgresTime.toFixed(4)}s</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-sky-200/50">
                <span className="text-sm font-medium text-slate-600">Filas:</span>
                <span className="font-bold text-sky-700">{postgresResult.row_count.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-sky-200/50">
                <span className="text-sm font-medium text-slate-600">Columnas:</span>
                <span className="font-bold text-sky-700">{postgresResult.columns.length}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium text-slate-600">Estado:</span>
                <span className="font-bold text-emerald-600 capitalize bg-emerald-50 px-2.5 py-1 rounded-lg text-sm">{postgresResult.status}</span>
              </div>
            </div>
          </div>

          <div className="p-6 border-2 border-amber-200 rounded-xl bg-amber-50/50">
            <h4 className="flex items-center gap-2.5 mb-5 text-base font-bold text-amber-900">
              <div className="w-2.5 h-2.5 bg-amber-600 rounded-full shadow-md"></div>
              ClickHouse
              <span className="text-xs font-medium text-amber-600 bg-amber-100 px-2.5 py-1 rounded-full ml-auto">Orientada a Columnas</span>
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-amber-200/50">
                <span className="text-sm font-medium text-slate-600">Tiempo:</span>
                <span className="font-mono font-bold text-amber-700">{clickhouseTime.toFixed(4)}s</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-amber-200/50">
                <span className="text-sm font-medium text-slate-600">Filas:</span>
                <span className="font-bold text-amber-700">{clickhouseResult.row_count.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-amber-200/50">
                <span className="text-sm font-medium text-slate-600">Columnas:</span>
                <span className="font-bold text-amber-700">{clickhouseResult.columns.length}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium text-slate-600">Estado:</span>
                <span className="font-bold text-emerald-600 capitalize bg-emerald-50 px-2.5 py-1 rounded-lg text-sm">{clickhouseResult.status}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="overflow-hidden bg-white border shadow-sm border-slate-200 rounded-2xl">
        <button
          onClick={() => setShowPostgresData(!showPostgresData)}
          className="flex items-center justify-between w-full py-5 transition-all border-b px-7 bg-sky-50/50 hover:bg-sky-100/70 border-slate-200"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-sky-100">
              <TableIcon className="w-5 h-5 text-sky-700" />
            </div>
            <div className="text-left">
              <h3 className="text-base font-bold text-sky-900">
                Resultados PostgreSQL
              </h3>
              <p className="text-xs font-medium text-slate-600">{postgresResult.data.length.toLocaleString()} filas</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">
              {showPostgresData ? 'Ocultar' : 'Mostrar'}
            </span>
            {showPostgresData ? (
              <ChevronUp className="w-5 h-5 text-sky-700" />
            ) : (
              <ChevronDown className="w-5 h-5 text-sky-700" />
            )}
          </div>
        </button>
        {showPostgresData && (
          <div className="p-7 bg-slate-50/30">
            <ResultTable
              result={postgresResult}
              colorScheme={{
                headerBg: 'bg-sky-100',
                headerText: 'text-sky-800'
              }}
            />
          </div>
        )}
      </div>

      <div className="overflow-hidden bg-white border shadow-sm border-slate-200 rounded-2xl">
        <button
          onClick={() => setShowClickhouseData(!showClickhouseData)}
          className="flex items-center justify-between w-full py-5 transition-all border-b px-7 bg-amber-50/50 hover:bg-amber-100/70 border-slate-200"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-100">
              <TableIcon className="w-5 h-5 text-amber-700" />
            </div>
            <div className="text-left">
              <h3 className="text-base font-bold text-amber-900">
                Resultados ClickHouse
              </h3>
              <p className="text-xs font-medium text-slate-600">{clickhouseResult.data.length.toLocaleString()} filas</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">
              {showClickhouseData ? 'Ocultar' : 'Mostrar'}
            </span>
            {showClickhouseData ? (
              <ChevronUp className="w-5 h-5 text-amber-700" />
            ) : (
              <ChevronDown className="w-5 h-5 text-amber-700" />
            )}
          </div>
        </button>
        {showClickhouseData && (
          <div className="p-7 bg-slate-50/30">
            <ResultTable
              result={clickhouseResult}
              colorScheme={{
                headerBg: 'bg-amber-100',
                headerText: 'text-amber-800'
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default ComparisonPanel