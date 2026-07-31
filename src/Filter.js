function Filter({
  startDate,
  endDate,
  setStartDate,
  setEndDate,
  searchTerm,
  filterCategory,
  setFilterCategory,
  setSearchTerm,
}) {
  return (
    <>
      <h2>Filter</h2>

      <form onSubmit={(e) => e.preventDefault()}>
        <div className="top-filter">
          <select
            className="filter-select"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Utilities">Utilities</option>
            <option value="Education">Education</option>
            <option value="Shopping">Shopping</option>
            <option value="Health">Health</option>
            <option value="Others">Others</option>
          </select>

          <div className="date-filter">
            <input
              className=""
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <span>to</span>
            <input
              className=""
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>
        <input
          className="filter-input"
          type="text"
          placeholder="Search expenses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div style={{ marginTop: 8 }} className="clear-filter">
          <button
            type="button"
            onClick={() => {
              setFilterCategory("all");
              setSearchTerm("");
              setStartDate("");
              setEndDate("");
            }}
          >
            Clear Filters
          </button>
        </div>
      </form>

      <hr></hr>
    </>
  );
}

export default Filter;
