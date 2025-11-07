import React from "react";

const NavBar = ({ setFilter }) => {
  const handleTitleChange = (e) => {
    setFilter((prev) => ({ ...prev, title: e.target.value }));
  };

  const handleRateChange = (e) => {
    setFilter((prev) => ({ ...prev, rate: Number(e.target.value) }));
  };

  return (
    <nav className="navbar">
      <h2 className="navbar-title">🎬 My Movie App</h2>

      <div className="nav-controls">
        <input
          type="text"
          placeholder="🔍 Search by title..."
          onChange={handleTitleChange}
        />

        <select onChange={handleRateChange} defaultValue="0">
          <option value="0">All Ratings</option>
          <option value="1">⭐ 1+</option>
          <option value="2">⭐ 2+</option>
          <option value="3">⭐ 3+</option>
          <option value="4">⭐ 4+</option>
          <option value="5">⭐ 5</option>
        </select>
      </div>
    </nav>
  );
};

export default NavBar;

