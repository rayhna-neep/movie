const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <img src={movie.image} alt={movie.name} />
      <div className="movie-card-content">
        <h3>{movie.name}</h3>
        <p>{movie.description}</p>
        <div className="rating">
          ⭐ <span>{movie.rating}/5</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
