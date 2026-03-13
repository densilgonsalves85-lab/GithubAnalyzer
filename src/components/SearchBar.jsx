import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SearchBar = ({ initialValue = '' }) => {
  const [username, setUsername] = useState(initialValue);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = username.trim();
    
    if (!trimmed) {
      setError('Please enter a username');
      return;
    }
    
    if (/[^a-zA-Z0-9-]/.test(trimmed)) {
      setError('Invalid GitHub username format');
      return;
    }
    
    setError('');
    navigate(`/user/${trimmed}`);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mb-8 relative">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-github-muted group-focus-within:text-primary-500 transition-colors">
          <Search size={22} />
        </div>
        <input
          type="text"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            if (error) setError('');
          }}
          className="w-full pl-12 pr-32 py-4 bg-github-card border border-github-border rounded-xl text-github-text placeholder-github-muted focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all text-lg shadow-sm"
          placeholder="Enter GitHub username..."
        />
        <button 
          type="submit"
          className="absolute inset-y-2 right-2 px-6 bg-primary-600 hover:bg-primary-500 text-white font-medium rounded-lg transition-colors flex items-center shadow-md active:scale-95"
        >
          Search
        </button>
      </div>
      {error && <p className="absolute -bottom-6 left-2 text-red-500 text-sm">{error}</p>}
    </form>
  );
};

export default SearchBar;
