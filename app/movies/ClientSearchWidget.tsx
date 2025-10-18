'use client'

import React, { useState, useEffect } from 'react'

interface Movie {
  imdbID: string
  Title: string
  Year: string
  Poster: string
  Type: string
}

interface SearchResult {
  Search: Movie[]
  totalResults: string
  Response: string
  Error?: string
}

const API_KEY = 'cd3b1a20'

export default function ClientSearchWidget() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (query.length < 3) {
      setResults([])
      setError('')
      return
    }

    const delayDebounce = setTimeout(async () => {
      setLoading(true)
      try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`)
        const data: SearchResult = await res.json()
        if (data.Response === 'True') {
          setResults(data.Search)
          setError('')
        } else {
          setResults([])
          setError(data.Error || 'No se encontraron resultados')
        }
      } catch {
        setError('Error en la búsqueda')
        setResults([])
      }
      setLoading(false)
    }, 500)

    return () => clearTimeout(delayDebounce)
  }, [query])

  return (
    <div className="bg-white/90 backdrop-blur rounded-2xl shadow-2xl p-6 border-4 border-white mt-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">🔎 Buscar Películas/Series (CSR)</h2>
      <input
        type="text"
        placeholder="Escribe para buscar..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="w-full p-3 border-2 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-purple-500 transition"
      />
      {loading && <p className="text-purple-600 font-semibold">Cargando...</p>}
      {error && <p className="text-red-600 font-semibold">{error}</p>}

      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-h-96 overflow-y-auto">
        {results.map(movie => (
          <li
            key={movie.imdbID}
            className="bg-gray-100 rounded-lg p-2 flex flex-col items-center"
          >
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.png'}
              alt={movie.Title}
              className="w-28 h-40 object-cover rounded mb-2"
            />
            <h3 className="text-md font-semibold text-center">{movie.Title}</h3>
            <p className="text-gray-600">{movie.Year}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
