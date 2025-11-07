const Filter = ({ setFilter }) => {
  const handleTitleChange = (e) => {
    setFilter((prev) => ({ ...prev, title: e.target.value }));
  };

  const handleRateChange = (e) => {
    setFilter((prev) => ({ ...prev, rate: Number(e.target.value) }));
  };

  return (
    <div style={{ margin: "1rem" }}>
      <input
        type="text"
        placeholder="Search by title..."
        onChange={handleTitleChange}
      />
      <input
        type="number"
        placeholder="Minimum rating..."
        min="0"
        max="5"
        onChange={handleRateChange}
      />
    </div>
  );
};

export default Filter;
