'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'

interface MovieDetailProps {
  imdbID: string
  onClose: () => void
}

interface MovieDetail {
  Title: string
  Year: string
  Rated: string
  Released: string
  Runtime: string
  Genre: string
  Director: string
  Writer: string
  Actors: string
  Plot: string
  Language: string
  Country: string
  Awards: string
  Poster: string
  Ratings: { Source: string; Value: string }[]
  imdbRating: string
  imdbVotes: string
  Type: string
  DVD: string
  BoxOffice: string
  Production: string
  Website: string
  Response: string
  Error?: string
}

const API_KEY = 'cd3b1a20'

export default function MovieDetailModal({ imdbID, onClose }: MovieDetailProps) {
  const [movie, setMovie] = useState<MovieDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchMovieDetail = async () => {
      setLoading(true)
      try {
        const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`)
        if (res.data.Response === 'True') {
          setMovie(res.data)
          setError('')
        } else {
          setError(res.data.Error || 'No se encontró información')
          setMovie(null)
        }
      } catch {
        setError('Error al cargar detalles')
        setMovie(null)
      }
      setLoading(false)
    }

    fetchMovieDetail()
  }, [imdbID])

  if (!movie && !loading) return null

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-3xl w-full max-h-[80vh] overflow-y-auto p-6 relative"
        onClick={e => e.stopPropagation()}
      >
        <button
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-2xl font-bold"
          onClick={onClose}
          aria-label="Cerrar modal"
        >
          &times;
        </button>

        {loading ? (
          <p className="text-center text-purple-600 font-semibold">Cargando detalles...</p>
        ) : error ? (
          <p className="text-center text-red-600 font-semibold">{error}</p>
        ) : movie ? (
          <>
            <h2 className="text-3xl font-bold mb-4 text-center">{movie.Title} ({movie.Year})</h2>
            <div className="flex flex-col md:flex-row gap-6">
              <img
                src={movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.png'}
                alt={movie.Title}
                className="w-48 h-64 object-cover rounded"
              />
              <div className="flex-1">
                <p><strong>Género:</strong> {movie.Genre}</p>
                <p><strong>Director:</strong> {movie.Director}</p>
                <p><strong>Actores:</strong> {movie.Actors}</p>
                <p><strong>Calificación IMDB:</strong> {movie.imdbRating} ({movie.imdbVotes} votos)</p>
                <p className="mt-4"><strong>Sinopsis:</strong> {movie.Plot}</p>
                <p><strong>Premios:</strong> {movie.Awards}</p>
                <p><strong>Idioma:</strong> {movie.Language}</p>
                <p><strong>País:</strong> {movie.Country}</p>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  )
}
