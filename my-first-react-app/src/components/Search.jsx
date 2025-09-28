import React from "react";

const Search = ({ searchTerm, setSearchTerm }) => {
  const handleChange = (e) => {
    setSearchTerm(e.target.value); // Update the searchTerm when input changes
  };

  return (
    <div className="search">
      <div>
        <img src="search.svg" alt="search" /> {/* Fixed the alt attribute */}
        <input
          type="text"
          placeholder="Search through thousands of movies"
          value={searchTerm} // Bind the input value to searchTerm
          onChange={(event) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Search;
