import { useState, useEffect } from 'react';
import axios from 'axios';
import { AlertCircle, X } from 'lucide-react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import UserCard from './components/UserCard';
import SearchHistory from './components/SearchHistory';
import { GitHubUser, UserHistoryItem } from './types';

export default function App() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [history, setHistory] = useState<UserHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get('/api/history');
      setHistory(response.data);
    } catch (err) {
      console.error('Failed to fetch history:', err);
    }
  };

  const handleSearch = async (username: string) => {
    setIsLoading(true);
    setError(null);
    setUser(null);

    try {
      const response = await axios.get(`/api/user/${username}`);
      setUser(response.data);
      fetchHistory();
    } catch (err: any) {
      if (err.response && err.response.status === 404) {
        setError('GitHub user not found. Please check the username.');
      } else {
        setError('An error occurred while fetching data. Please try again later.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteHistory = async (id: string) => {
    try {
      await axios.delete(`/api/history/${id}`);
      setHistory((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error('Failed to delete history item:', err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20 transition-colors duration-500 dark:bg-gray-950">
      <Navbar />


      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Find <span className="text-primary-600 dark:text-primary-400">GitHub</span> Users
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-500 dark:text-gray-400">
            Search for developers, explore their profiles, and keep track of your recent searches in one beautiful dashboard.
          </p>
        </div>

        <div className="mb-10">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {error && (
          <div className="mx-auto mb-8 max-w-3xl">
            <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-800 dark:border-red-800/50 dark:bg-red-900/20 dark:text-red-400">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <p className="flex-1 text-sm font-medium">{error}</p>
              <button
                type="button"
                onClick={() => setError(null)}
                className="rounded-full p-1 hover:bg-red-100 dark:hover:bg-red-800/30"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {user ? (
              <UserCard user={user} />
            ) : (
              <div className="flex h-64 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-white/50 text-center dark:border-gray-700 dark:bg-gray-800/50">
                <div className="text-gray-400 dark:text-gray-500">
                  <svg className="mx-auto mb-4 h-12 w-12 opacity-50" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                  </svg>
                  <p className="mb-1 text-lg font-semibold">No user selected</p>
                  <p className="text-sm">Search for a GitHub username above to view their profile.</p>
                </div>
              </div>
            )}
          </div>
          <div className="lg:col-span-1">
            <SearchHistory history={history} onSelect={handleSearch} onDelete={handleDeleteHistory} />
          </div>
        </div>
      </main>
    </div>
  );
}
