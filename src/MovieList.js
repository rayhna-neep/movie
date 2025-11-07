
import MovieCard from "./MovieCard";

const MovieList = ({ movies }) => {
  return (
    <div className="movie-list">
      {movies.length ? (
        movies.map((movie, index) => <MovieCard key={index} movie={movie} />)
      ) : (
        <h3>No movies found</h3>
      )}
    </div>
  );
};

export default MovieList;
