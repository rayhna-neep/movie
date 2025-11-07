import React, { useState } from "react";

const AddMovie = ({ addMovie }) => {
  const [newMovie, setNewMovie] = useState({
    name: "",
    description: "",
    image: "",
    rating: 0,
  });
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewMovie({ ...newMovie, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newMovie.name || !newMovie.description || !newMovie.image) {
      alert("Please fill all fields!");
      return;
    }
    addMovie(newMovie);
    setNewMovie({ name: "", description: "", image: "", rating: 0 });
  };

  return (
    <div className="add-movie">
      <h3>🎥 Add a New Movie</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Movie Title"
          value={newMovie.name}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Movie Description"
          rows="3"
          value={newMovie.description}
          onChange={handleChange}
        ></textarea>

        <input
          type="text"
          name="image"
          placeholder="Poster Image URL"
          value={newMovie.image}
          onChange={handleChange}
        />

        <select
          name="rating"
          value={newMovie.rating}
          onChange={handleChange}
        >
          <option value="0">Select Rating</option>
          <option value="1">⭐ 1</option>
          <option value="2">⭐ 2</option>
          <option value="3">⭐ 3</option>
          <option value="4">⭐ 4</option>
          <option value="5">⭐ 5</option>
        </select>

        <button type="submit">Add Movie</button>
      </form>
    </div>
  );
};

export default AddMovie;
