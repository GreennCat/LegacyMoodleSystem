import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function LegacyAdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate login attempt
    setTimeout(() => {
      setError('Invalid username or password. Please try again.');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <>
      <div className="min-h-screen bg-white" data-source="go awayyy shuuu" data-note="lol hi">
      
      {/* Header */}
      <div className="bg-gray-800 border-b-4 border-gray-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            <div className="flex items-center">
              <img 
                src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iNCIgZmlsbD0iIzAwN0VGRiIvPgo8cGF0aCBkPSJNMTYgOEMxMi42ODYgOCAxMCAxMC42ODYgMTAgMTRDMTAgMTcuMzE0IDEyLjY4NiAyMCAxNiAyMEMxOS4zMTQgMjAgMjIgMTcuMzE0IDIyIDE0QzIyIDEwLjY4NiAxOS4zMTQgOCAxNiA4WiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZD0iTTE2IDEwQzEzLjc5IDEwIDEyIDExLjc5IDEyIDE0QzEyIDE2LjIxIDEzLjc5IDE4IDE2IDE4QzE4LjIxIDE4IDIwIDE2LjIxIDIwIDE0QzIwIDExLjc5IDE4LjIxIDEwIDE2IDEwWiIgZmlsbD0iIzAwN0VGRiIvPgo8L3N2Zz4K" 
                alt="Moodle Logo" 
                className="h-6 w-6 mr-2"
              />
              <h1 className="text-lg font-bold text-white">Moodle Learning Management System</h1>
            </div>
            <div className="text-xs text-gray-300 font-mono">
              v2.8.1 (Build: 20140315)
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-screen py-8 px-4">
        <div className="max-w-sm w-full">
          <div className="bg-gray-100 border-2 border-gray-400 p-6 rounded-none">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                🔐 Administrator Login
              </h2>
              <p className="text-sm text-gray-600 font-mono">
                Legacy Admin Portal v2.8.1
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="username" className="block text-sm font-bold text-gray-700 mb-1">
                  Username:
                </label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  className="w-full px-3 py-2 border-2 border-gray-400 bg-white text-gray-800 focus:outline-none focus:border-gray-600"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-bold text-gray-700 mb-1">
                  Password:
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="w-full px-3 py-2 border-2 border-gray-400 bg-white text-gray-800 focus:outline-none focus:border-gray-600"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {error && (
                <div className="bg-red-100 border-2 border-red-400 text-red-700 px-3 py-2 text-sm font-bold">
                  ⚠️ {error}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2 px-4 bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 text-white font-bold border-2 border-gray-500 focus:outline-none"
                >
                  {isLoading ? '🔄 Signing in...' : '🔑 Login'}
                </button>
              </div>

              <div className="text-center pt-2">
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 underline">
                  Forgot your password?
                </a>
              </div>
            </form>

            {/* Footer */}
            <div className="mt-6 pt-4 border-t-2 border-gray-400">
              <div className="text-xs text-gray-600 font-mono space-y-1">
                <p><strong>Database:</strong> MySQL 5.7.33</p>
                <p><strong>Server:</strong> Apache/2.2.22 (Ubuntu)</p>
                <p><strong>PHP Version:</strong> 5.6.40</p>
                <p className="text-gray-500 mt-3">
                  © 2014 Moodle Pty Ltd. All rights reserved.
                </p>
                <p className="text-gray-400 text-xs mt-2">
                  src: <a href="/" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-700 underline">hmm</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}
