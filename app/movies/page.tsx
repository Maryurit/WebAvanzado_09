import React from 'react'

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

async function getPopularMovies(): Promise<Movie[]> {
  try {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=batman&type=movie`)
    const data: SearchResult = await res.json()
    if (data.Response === 'True') {
      return data.Search
    }
    return []
  } catch {
    return []
  }
}

// Aquí importas el componente cliente
import ClientSearchWidget from './ClientSearchWidget'

export default async function MoviesPage() {
  const popularMoviesFromServer = await getPopularMovies()

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">
          🎬 Galería de Películas y Series
        </h1>

        <section className="bg-white/90 backdrop-blur rounded-2xl shadow-2xl p-6 border-4 border-white mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">🎥 Películas Populares (SSR)</h2>

          {popularMoviesFromServer.length === 0 ? (
            <p className="text-gray-700 font-semibold">No se encontraron películas populares.</p>
          ) : (
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-h-[400px] overflow-y-auto">
              {popularMoviesFromServer.map(movie => (
                <li
                  key={movie.imdbID}
                  className="bg-gray-100 rounded-lg p-2 flex flex-col items-center"
                >
                  <img
                    src={movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.png'}
                    alt={movie.Title}
                    className="w-32 h-44 object-cover rounded mb-2"
                  />
                  <h3 className="text-lg font-semibold text-center">{movie.Title}</h3>
                  <p className="text-gray-600">{movie.Year}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <ClientSearchWidget />
        </section>
      </div>
    </div>
  )
}
