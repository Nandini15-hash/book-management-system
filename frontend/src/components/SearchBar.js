import React, { useState } from 'react';

const SearchBar = ({ onSearch, onClear }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
    }
  };

  const handleClear = () => {
    setSearchTerm('');
    onClear();
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex gap-2">
      <div className="flex-grow-1">
        <input
          type="text"
          className="form-control"
          placeholder="Search books by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-outline-primary">
        Search
      </button>
      <button type="button" className="btn btn-outline-secondary" onClick={handleClear}>
        Clear
      </button>
    </form>
  );
};

export default SearchBar;