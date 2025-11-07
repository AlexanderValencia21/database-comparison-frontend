import { useState, useEffect } from 'react'
import { 
  Play, 
  RotateCcw, 
  Activity, 
  AlertCircle,
  Loader2,
  GitCompare
} from 'lucide-react'
import { getHealth, getQueries, executeQuery } from './services/api'
import DatabaseSelector from './components/DatabaseSelector'
import QuerySelector from './components/QuerySelector'
import ResultsTable from './components/ResultsTable'
import ComparisonPanel from './components/ComparisonPanel'
import './App.css'

function App() {
  // Estados principales
  const [queries, setQueries] = useState([])
  const [selectedQuery, setSelectedQuery] = useState(null)
  const [selectedDatabase, setSelectedDatabase] = useState(null)
  const [health, setHealth] = useState(null)
  
  // Estados de resultados
  const [currentResult, setCurrentResult] = useState(null)
  const [postgresResult, setPostgresResult] = useState(null)
  const [clickhouseResult, setClickhouseResult] = useState(null)
  
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showComparison, setShowComparison] = useState(false)

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [healthData, queriesData] = await Promise.all([
          getHealth(),
          getQueries()
        ])
        setHealth(healthData)
        setQueries(queriesData)
      } catch (err) {
        setError('Error al conectar con el servidor: ' + err.message)
      } finally {
        setInitialLoading(false)
      }
    }

    loadInitialData()
  }, [])

  const handleExecuteQuery = async () => {
    if (!selectedQuery || !selectedDatabase) {
      alert('Por favor selecciona una consulta y una base de datos')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const result = await executeQuery(selectedQuery.id, selectedDatabase)
      setCurrentResult(result)

      if (selectedDatabase === 'postgres') {
        setPostgresResult(result)
      } else {
        setClickhouseResult(result)
      }
    } catch (err) {
      setError('Error al ejecutar la consulta: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleExecuteBoth = async () => {
    if (!selectedQuery) {
      alert('Por favor selecciona una consulta')
      return
    }

    setLoading(true)
    setError(null)
    setShowComparison(true)

    try {
      const [postgresRes, clickhouseRes] = await Promise.all([
        executeQuery(selectedQuery.id, 'postgres'),
        executeQuery(selectedQuery.id, 'clickhouse')
      ])

      setPostgresResult(postgresRes)
      setClickhouseResult(clickhouseRes)
      setCurrentResult(null)
    } catch (err) {
      setError('Error al ejecutar las consultas: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setSelectedQuery(null)
    setSelectedDatabase(null)
    setCurrentResult(null)
    setPostgresResult(null)
    setClickhouseResult(null)
    setError(null)
    setShowComparison(false)
  }

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <Loader2 className="w-12 h-12 mx-auto mb-4 text-blue-600 animate-spin" />
          <p className="text-gray-600">Conectando con el servidor...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-gray-50 to-slate-100">
      <header className="sticky top-0 z-50 border-b shadow-sm bg-white/80 backdrop-blur-sm border-slate-200">
        <div className="px-6 py-6 mx-auto max-w-[1600px]">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Comparación de Bases de Datos
              </h1>
              <p className="mt-2 text-base text-slate-600">
                Análisis de rendimiento: PostgreSQL vs ClickHouse
              </p>
            </div>

            {health && (
              <div className="flex items-center gap-6 px-5 py-3 border bg-slate-50 rounded-xl border-slate-200">
                <div className="flex items-center gap-2.5">
                  <div className={`w-2.5 h-2.5 rounded-full ${
                    health.postgres === 'connected' ? 'bg-emerald-500 shadow-lg shadow-emerald-500/50' : 'bg-red-500'
                  }`} />
                  <span className="text-sm font-medium text-slate-700">PostgreSQL</span>
                </div>
                <div className="w-px h-6 bg-slate-300" />
                <div className="flex items-center gap-2.5">
                  <div className={`w-2.5 h-2.5 rounded-full ${
                    health.clickhouse === 'connected' ? 'bg-emerald-500 shadow-lg shadow-emerald-500/50' : 'bg-red-500'
                  }`} />
                  <span className="text-sm font-medium text-slate-700">ClickHouse</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="px-8 py-10 mx-auto max-w-[1600px]">
        {error && (
          <div className="flex items-start gap-4 p-6 mb-10 border border-red-200 shadow-sm rounded-xl bg-red-50/80 backdrop-blur-sm">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-base font-semibold text-red-900">Error</h3>
              <p className="mt-2 text-sm leading-relaxed text-red-700">{error}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-4">
            <div className="overflow-hidden bg-white border shadow-md rounded-2xl border-slate-200">
              <div className="px-8 py-6 border-b bg-linear-to-r from-slate-50 to-slate-100 border-slate-200">
                <h2 className="flex items-center gap-3 text-lg font-bold text-slate-800">
                  <span className="flex items-center justify-center w-8 h-8 text-sm font-bold text-white rounded-lg shadow-sm bg-slate-700">1</span>
                  Selecciona una consulta
                </h2>
              </div>
              <div className="p-8">
                <QuerySelector
                  queries={queries}
                  selected={selectedQuery}
                  onSelect={setSelectedQuery}
                  disabled={loading}
                />
              </div>
            </div>
            {!showComparison && (
              <div className="overflow-hidden bg-white border shadow-md rounded-2xl border-slate-200">
                <div className="px-8 py-6 border-b bg-linear-to-r from-slate-50 to-slate-100 border-slate-200">
                  <h2 className="flex items-center gap-3 text-lg font-bold text-slate-800">
                    <span className="flex items-center justify-center w-8 h-8 text-sm font-bold text-white rounded-lg shadow-sm bg-slate-700">2</span>
                    Selecciona la base de datos
                  </h2>
                </div>
                <div className="p-8">
                  <DatabaseSelector
                    selected={selectedDatabase}
                    onSelect={setSelectedDatabase}
                    disabled={loading}
                  />
                </div>
              </div>
            )}

            <div className="overflow-hidden bg-white border shadow-md rounded-2xl border-slate-200">
              <div className="px-8 py-6 border-b bg-linear-to-r from-slate-50 to-slate-100 border-slate-200">
                <h2 className="flex items-center gap-3 text-lg font-bold text-slate-800">
                  <span className="flex items-center justify-center w-8 h-8 text-sm font-bold text-white rounded-lg shadow-sm bg-slate-700">{showComparison ? '2' : '3'}</span>
                  Ejecutar
                </h2>
              </div>
              <div className="p-8 space-y-4">
                {!showComparison && (
                  <button
                    onClick={handleExecuteQuery}
                    disabled={loading || !selectedQuery || !selectedDatabase}
                    className="flex items-center justify-center w-full gap-3 px-5 py-3.5 font-semibold text-white transition-all bg-linear-to-r from-slate-700 to-slate-800 rounded-xl hover:from-slate-800 hover:to-slate-900 disabled:from-slate-300 disabled:to-slate-300 disabled:cursor-not-allowed shadow-md hover:shadow-lg disabled:shadow-none"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Ejecutando...
                      </>
                    ) : (
                      <>
                        <Play className="w-5 h-5" />
                        Ejecutar Consulta
                      </>
                    )}
                  </button>
                )}

                <button
                  onClick={handleExecuteBoth}
                  disabled={loading || !selectedQuery}
                  className="flex items-center justify-center w-full gap-3 px-5 py-3.5 font-semibold text-white transition-all bg-linear-to-r from-indigo-600 to-indigo-700 rounded-xl hover:from-indigo-700 hover:to-indigo-800 disabled:from-slate-300 disabled:to-slate-300 disabled:cursor-not-allowed shadow-md hover:shadow-lg disabled:shadow-none"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Comparando...
                    </>
                  ) : (
                    <>
                      <GitCompare className="w-5 h-5" />
                      Comparar Ambas
                    </>
                  )}
                </button>

                <button
                  onClick={handleReset}
                  disabled={loading}
                  className="flex items-center justify-center w-full gap-3 px-5 py-3.5 font-medium text-slate-700 transition-all bg-slate-100 rounded-xl hover:bg-slate-200 disabled:opacity-50 border border-slate-200"
                >
                  <RotateCcw className="w-4 h-4" />
                  Resetear
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden min-h-[600px]">
              <div className="px-8 py-6 border-b bg-linear-to-r from-slate-50 to-slate-100 border-slate-200">
                <h2 className="text-lg font-bold text-slate-800">
                  Resultados
                </h2>
              </div>
              <div className="p-8">
                {showComparison ? (
                  <ComparisonPanel
                    postgresResult={postgresResult}
                    clickhouseResult={clickhouseResult}
                  />
                ) : (
                  <ResultsTable result={currentResult} />
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-16 border-t bg-white/80 backdrop-blur-sm border-slate-200">
        <div className="px-6 py-8 mx-auto max-w-[1600px]">
          <p className="text-sm font-medium text-center text-slate-600">
            Trabajo de Grado - Universidad del Valle - 2025
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App