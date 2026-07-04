import { motion } from 'framer-motion';
import { Users, UserPlus, FolderKanban, MapPin, Building2, Link as LinkIcon } from 'lucide-react';
import { GitHubUser } from '../types';

interface UserCardProps {
  user: GitHubUser;
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-gray-800"
    >
      <div className="h-32 w-full bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-cyan-600 dark:to-blue-700"></div>
      
      <div className="relative px-6 pb-6 sm:px-10 sm:pb-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:space-x-5">
          <div className="-mt-16 flex justify-center sm:-mt-20">
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="h-32 w-32 rounded-full border-4 border-white object-cover shadow-lg dark:border-gray-800 sm:h-40 sm:w-40"
              src={user.avatar_url}
              alt={user.name || user.login}
            />
          </div>
          
          <div className="mt-4 flex-1 text-center sm:mt-0 sm:pb-2 sm:text-left">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {user.name || user.login}
            </h1>
            <a 
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-medium text-primary-600 hover:underline dark:text-primary-400"
            >
              @{user.login}
            </a>
          </div>
        </div>

        {user.bio && (
          <p className="mt-6 text-center text-lg text-gray-600 dark:text-gray-300 sm:text-left">
            {user.bio}
          </p>
        )}

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {user.location && (
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <MapPin size={18} />
              <span>{user.location}</span>
            </div>
          )}
          {user.company && (
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <Building2 size={18} />
              <span>{user.company}</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <LinkIcon size={18} />
            <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400">
              GitHub Profile
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4 border-t border-gray-100 pt-8 dark:border-gray-700">
          <div className="flex flex-col items-center justify-center rounded-xl bg-gray-50 p-4 transition-colors hover:bg-gray-100 dark:bg-gray-700/50 dark:hover:bg-gray-700">
            <Users className="mb-2 text-blue-500" size={28} />
            <span className="text-2xl font-bold text-gray-900 dark:text-white">{user.followers}</span>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Followers</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl bg-gray-50 p-4 transition-colors hover:bg-gray-100 dark:bg-gray-700/50 dark:hover:bg-gray-700">
            <UserPlus className="mb-2 text-emerald-500" size={28} />
            <span className="text-2xl font-bold text-gray-900 dark:text-white">{user.following}</span>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Following</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl bg-gray-50 p-4 transition-colors hover:bg-gray-100 dark:bg-gray-700/50 dark:hover:bg-gray-700">
            <FolderKanban className="mb-2 text-purple-500" size={28} />
            <span className="text-2xl font-bold text-gray-900 dark:text-white">{user.public_repos}</span>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Repos</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
