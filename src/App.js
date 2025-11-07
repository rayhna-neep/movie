import React, { useState } from "react";
import NavBar from "./NavBar";
import MovieList from "./MovieList";
import moviesData from "./movies";
import AddMovie from "./AddMovie";

import "./App.css";

function App() {  
  const [movies, setMovies] = useState(moviesData);
  const [filter, setFilter] = useState({ title: "", rate: 0 });

  const addMovie = (newMovie) => setMovies([...movies, newMovie]);

  const filteredMovies = movies.filter(
    (movie) =>
      movie.name.toLowerCase().includes(filter.title.toLowerCase()) &&
      movie.rating >= filter.rate
  );

  return (
    <div>
      <NavBar setFilter={setFilter} />
      <MovieList movies={filteredMovies} />
      <AddMovie addMovie={addMovie} />
    </div>
  );
}

export default App;
