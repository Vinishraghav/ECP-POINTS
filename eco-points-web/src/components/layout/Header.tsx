import { FiBell, FiSearch } from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';
import { getInitials } from '../../lib/utils';

export const Header = () => {
  const { currentUser } = useAuth();
  
  return (
    <header className="bg-white shadow-sm">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 sm:text-sm"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
            <span className="sr-only">View notifications</span>
            <FiBell className="h-6 w-6" />
          </button>
          
          <div className="ml-4 flex items-center">
            <div className="flex-shrink-0">
              <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-green-100">
                <span className="text-sm font-medium text-green-700">
                  {currentUser?.displayName ? getInitials(currentUser.displayName) : 'U'}
                </span>
              </span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-700">
                {currentUser?.displayName || 'User'}
              </p>
              <p className="text-xs font-medium text-gray-500">
                {currentUser?.email}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
