import React, { useState, useEffect } from 'react';
import './App.css';
import './index.css';

function App() {

  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Load all movies
  useEffect(() => {
    async function getData() {
      const response = await fetch('/api/movies');
      const payload = await response.json();
      setMovies(payload.data);
    }
    getData();
  }, []);

  // Show movie details page
  if (selectedMovie) {
    return (
      <div className="App">

        <h1>{selectedMovie.title}</h1>

        <p><strong>Tagline:</strong> {selectedMovie.tagline}</p>

        <p><strong>Rating:</strong> ⭐ {selectedMovie.vote_average}/10</p>

        <p>
          <strong>Release Date:</strong>{" "}
          {new Date(selectedMovie.release_date).toLocaleDateString()}
        </p>

        <p><strong>Runtime:</strong> {selectedMovie.runtime} minutes</p>

        <p><strong>Overview:</strong> {selectedMovie.overview}</p>

        <button onClick={() => setSelectedMovie(null)}>
          Back to Movie List
        </button>

      </div>
    );
  }

  // Show movie list page
  return (
    <div className="App">

      <h1>Movie List</h1>

      {movies.length === 0 ? (
        <p>Loading movies...</p>
      ) : (
        <div className="movie-grid">

          {movies.map((movie, index) => (

            <div
              className="movie-card"
              key={index}
              onClick={() => setSelectedMovie(movie)}
            >

              <div className="movie-title">
                {movie.title}
              </div>

              <div className="movie-tagline">
                {movie.tagline || "No tagline available"}
              </div>

              <div className="movie-rating">
                ⭐ {movie.vote_average}/10
              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default App;
