import { formatDistanceToNow } from 'date-fns';
import { History, Search, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserHistoryItem } from '../types';

interface SearchHistoryProps {
  history: UserHistoryItem[];
  onSelect: (username: string) => void;
  onDelete: (id: string) => void;
}

export default function SearchHistory({ history, onSelect, onDelete }: SearchHistoryProps) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800/50">
        <History className="mb-3 text-gray-300 dark:text-gray-600" size={36} />
        <p className="font-medium text-gray-500 dark:text-gray-400">No search history yet.</p>
        <p className="mt-1 text-sm text-gray-400 dark:text-gray-500">Your recent searches will appear here.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-gray-700">
        <h2 className="flex items-center gap-2 text-base font-semibold text-gray-900 dark:text-white">
          <History size={18} className="text-primary-600 dark:text-primary-400" />
          Recent Searches
        </h2>
        <span className="rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-semibold text-primary-700 dark:bg-primary-900/40 dark:text-primary-400">
          {history.length}
        </span>
      </div>

      {/* List */}
      <ul className="divide-y divide-gray-100 dark:divide-gray-700">
        <AnimatePresence initial={false}>
          {history.map((item) => (
            <motion.li
              key={item._id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => onSelect(item.username)}
              className="group flex cursor-pointer items-center gap-3 px-5 py-4 transition-all hover:bg-primary-50/50 dark:hover:bg-gray-700/40"
            >
              {/* Avatar */}
              <div className="relative shrink-0">
                <img
                  src={item.avatar_url || `https://github.com/${item.username}.png`}
                  alt={item.username}
                  className="h-11 w-11 rounded-full bg-gray-100 object-cover ring-2 ring-white shadow-sm dark:bg-gray-700 dark:ring-gray-800"
                />
              </div>

              {/* Info */}
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-bold text-gray-900 dark:text-white group-hover:text-primary-700 dark:group-hover:text-primary-400">
                  {item.name || item.username}
                </span>
                <span className="truncate text-xs font-medium text-gray-500 dark:text-gray-400">
                  @{item.username}
                </span>
                <span className="mt-0.5 text-[10px] text-gray-400 dark:text-gray-500">
                  {formatDistanceToNow(new Date(item.searched_at), { addSuffix: true })}
                </span>
              </div>

              {/* Action buttons */}
              <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <button
                  type="button"
                  title="Remove from history"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(item._id);
                  }}
                  className="rounded-full p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/30 dark:hover:text-red-400"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
