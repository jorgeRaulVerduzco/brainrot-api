import { useState } from 'react';

interface Props {
  onSearch: (term: string) => void;
}

const SearchBar = ({ onSearch }: Props) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="input-group input-group-lg">
            <input
              type="text"
              className="form-control"
              placeholder="Buscar personajes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit(e)}
            />
            <button 
              className="btn btn-primary" 
              type="button"
              onClick={handleSubmit}
            >
              🔍
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;