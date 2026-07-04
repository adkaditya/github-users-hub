import { useState } from 'react';
import { Search } from 'lucide-react';
import { Button, TextInput } from 'flowbite-react';

interface SearchBarProps {
  onSearch: (username: string) => void;
  isLoading: boolean;
}

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-xl">
      <div className="relative flex items-center shadow-lg transition-shadow hover:shadow-xl dark:shadow-none">
        <div className="flex-1">
          <TextInput
            id="github-search"
            type="text"
            icon={Search}
            placeholder="Search GitHub username..."
            required
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full"
            sizing="lg"
            theme={{
              field: {
                input: {
                  colors: {
                    gray: "border-gray-300 bg-white text-gray-900 focus:border-primary-500 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 dark:focus:border-primary-500 dark:focus:ring-primary-500",
                  },
                  withIcon: {
                    on: "pl-12"
                  }
                }
              }
            }}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="absolute right-2 flex h-11 items-center justify-center rounded-xl bg-primary-600 px-6 font-semibold text-white shadow-lg transition-all hover:bg-primary-700 hover:shadow-primary-600/30 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-primary-500 dark:hover:bg-primary-400"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <svg className="h-4 w-4 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Searching...</span>
            </div>
          ) : (
            'Search'
          )}
        </button>
      </div>
    </form>
  );
}
