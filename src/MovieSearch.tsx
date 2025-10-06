import { useState } from 'react';
import axios from 'axios';

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

const API_KEY = import.meta.env.VITE_OMDB_API_KEY ;

const MovieSearch = () => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);

  const searchMovies = () => {
    if (!query.trim()) {
      alert("Vui lòng nhập tên phim!");
      return;
    }

    console.log("API_KEY =", API_KEY);

    axios
      .get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`)
      .then(res => {
        console.log(res.data);
        setMovies(res.data.Search || []);
      })
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h2>Ứng dụng Tìm kiếm phim</h2>
      <input
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Nhập tên phim bạn muốn tìm"
      />
      <button onClick={searchMovies}>Tìm kiếm</button>

      <div className="grid">
        {movies.map(movie => (
          <div key={movie.imdbID} className="card">
            <img src={movie.Poster} alt={movie.Title} />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieSearch;
