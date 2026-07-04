import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return (
        localStorage.getItem('theme') === 'dark' ||
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
      );
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    console.log('Toggling theme. Current isDark:', isDark);
    setIsDark(!isDark);
  };


  return (
    <nav className="fixed top-0 z-50 w-full border-b border-gray-200/80 bg-white/80 backdrop-blur-md dark:border-gray-800/80 dark:bg-gray-900/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">

        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white shadow-md shadow-primary-600/30 dark:bg-primary-500 dark:shadow-primary-500/20">
            <svg fill="currentColor" viewBox="0 0 1024 1024" height="20" width="20">
              <path d="M511.6 76.3C264.3 76.2 64 276.4 64 523.5 64 718.9 189.3 885 363.8 946c23.5 5.9 19.9-10.8 19.9-22.2v-77.5c-135.7 15.9-141.2-73.9-150.3-88.9C215 726 171.5 718 184.5 703c30.9-15.9 62.4 4 98.9 57.9 26.4 39.1 77.9 32.5 104 26 5.7-23.5 17.9-44.5 34.7-60.8-140.6-25.2-199.2-111-199.2-213 0-49.5 16.3-95 48.3-131.7-20.4-60.5 1.9-112.3 4.9-120 58.1-5.2 118.5 41.6 123.2 45.3 33-8.9 70.7-13.6 112.9-13.6 42.4 0 80.2 4.9 113.5 13.9 11.3-8.6 67.3-48.8 121.3-43.9 2.9 7.7 24.7 58.3 5.5 118 32.4 36.8 48.9 82.7 48.9 132.3 0 102.2-59 188.1-200 212.9a127.5 127.5 0 0 1 38.1 91v112.5c.8 9 0 17.9 15 17.9 177.1-59.7 304.6-227 304.6-424.1 0-247.2-200.4-447.3-447.5-447.3z" />
            </svg>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-bold text-gray-900 dark:text-white">
              GitHub <span className="text-primary-600 dark:text-primary-400">Hub</span>
            </span>
            <span className="text-[10px] font-medium tracking-wide text-gray-400 dark:text-gray-500">
              MERN Stack App
            </span>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">

          {/* GitHub link */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white sm:flex"
          >
            <svg fill="currentColor" viewBox="0 0 1024 1024" height="15" width="15">
              <path d="M511.6 76.3C264.3 76.2 64 276.4 64 523.5 64 718.9 189.3 885 363.8 946c23.5 5.9 19.9-10.8 19.9-22.2v-77.5c-135.7 15.9-141.2-73.9-150.3-88.9C215 726 171.5 718 184.5 703c30.9-15.9 62.4 4 98.9 57.9 26.4 39.1 77.9 32.5 104 26 5.7-23.5 17.9-44.5 34.7-60.8-140.6-25.2-199.2-111-199.2-213 0-49.5 16.3-95 48.3-131.7-20.4-60.5 1.9-112.3 4.9-120 58.1-5.2 118.5 41.6 123.2 45.3 33-8.9 70.7-13.6 112.9-13.6 42.4 0 80.2 4.9 113.5 13.9 11.3-8.6 67.3-48.8 121.3-43.9 2.9 7.7 24.7 58.3 5.5 118 32.4 36.8 48.9 82.7 48.9 132.3 0 102.2-59 188.1-200 212.9a127.5 127.5 0 0 1 38.1 91v112.5c.8 9 0 17.9 15 17.9 177.1-59.7 304.6-227 304.6-424.1 0-247.2-200.4-447.3-447.5-447.3z" />
            </svg>
            GitHub
          </a>

          {/* Divider */}
          <div className="hidden h-5 w-px bg-gray-200 dark:bg-gray-700 sm:block" />

          {/* Dark / Light toggle */}
          <button
            id="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="relative flex h-9 w-[68px] items-center rounded-full border border-gray-200 bg-gray-100 px-1 shadow-inner transition-colors duration-300 dark:border-gray-700 dark:bg-gray-800"
          >
            {/* Sun icon (left) */}
            <Sun
              size={13}
              className={`absolute left-2 transition-all duration-300 ${
                isDark ? 'text-gray-500 opacity-40' : 'text-amber-500 opacity-100'
              }`}
            />

            {/* Moon icon (right) */}
            <Moon
              size={13}
              className={`absolute right-2 transition-all duration-300 ${
                isDark ? 'text-blue-400 opacity-100' : 'text-gray-400 opacity-40'
              }`}
            />

            {/* Sliding thumb */}
            <span
              className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full shadow-md transition-all duration-300 ease-in-out ${
                isDark
                  ? 'translate-x-[34px] bg-blue-600 text-white'
                  : 'translate-x-0 bg-white text-amber-500'
              }`}
            >
              {isDark ? <Moon size={12} /> : <Sun size={12} />}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}

