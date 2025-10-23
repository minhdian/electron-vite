import { useState } from 'react'
import LogViewer from './components/LogViewer'
import Settings from './components/Settings'

function App(): React.JSX.Element {
  const [activeTab, setActiveTab] = useState<'log' | 'settings'>('log')
  const [autoScroll, setAutoScroll] = useState(true)
  const [showTimestamps, setShowTimestamps] = useState(true)

  return (
    <div className="bg-gray-900 text-gray-100 h-screen flex flex-col">
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Tab Navigation */}
        <div className="bg-gray-800 border-b border-gray-700">
          <div className="flex">
            <button
              onClick={() => setActiveTab('log')}
              className={`px-6 py-3 text-sm font-medium border-b-2 flex items-center gap-2 ${
                activeTab === 'log'
                  ? 'border-blue-500 text-blue-400 bg-blue-500 bg-opacity-10'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="4 17 10 11 4 5"></polyline>
                <line x1="12" y1="19" x2="20" y2="19"></line>
              </svg>
              Log Output
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-6 py-3 text-sm font-medium border-b-2 flex items-center gap-2 ${
                activeTab === 'settings'
                  ? 'border-blue-500 text-blue-400 bg-blue-500 bg-opacity-10'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M12 1v6M12 17v6m6-12h-6m0 0H6m6 0V7m0 10v-4"></path>
              </svg>
              Settings
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-hidden">
          {activeTab === 'log' ? (
            <LogViewer autoScroll={autoScroll} />
          ) : (
            <Settings
              autoScroll={autoScroll}
              setAutoScroll={setAutoScroll}
              showTimestamps={showTimestamps}
              setShowTimestamps={setShowTimestamps}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default App
