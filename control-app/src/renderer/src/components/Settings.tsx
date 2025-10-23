import { useState, useEffect } from 'react'

interface SettingsProps {
  autoScroll: boolean
  setAutoScroll: (value: boolean) => void
  showTimestamps: boolean
  setShowTimestamps: (value: boolean) => void
}

export default function Settings({
  autoScroll,
  setAutoScroll,
  showTimestamps,
  setShowTimestamps
}: SettingsProps): React.JSX.Element {
  const [socketUrl, setSocketUrl] = useState('ws://localhost:3000')
  const [isConnected, setIsConnected] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState('Disconnected')
  const [socket, setSocket] = useState<WebSocket | null>(null)

  const handleConnect = (): void => {
    if (!socketUrl) return

    if (socket) {
      socket.close()
    }

    try {
      const ws = new WebSocket(socketUrl)

      ws.onopen = (): void => {
        console.log('WebSocket connected')
        setIsConnected(true)
        setConnectionStatus('Connected')
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if ((window as any).addLog) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          ;(window as any).addLog('SYSTEM', `Connected to ${socketUrl}`)
        }
      }

      ws.onmessage = (event): void => {
        try {
          const message = JSON.parse(event.data)
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          if ((window as any).addLog) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ;(window as any).addLog('INFO', `WebSocket: ${message.data || event.data}`)
          }
        } catch {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          if ((window as any).addLog) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ;(window as any).addLog('INFO', `WebSocket: ${event.data}`)
          }
        }
      }

      ws.onerror = (error): void => {
        console.error('WebSocket error:', error)
        setIsConnected(false)
        setConnectionStatus('Connection Failed')
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if ((window as any).addLog) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          ;(window as any).addLog('ERROR', 'WebSocket connection error')
        }
      }

      ws.onclose = (): void => {
        console.log('WebSocket disconnected')
        setIsConnected(false)
        setConnectionStatus('Disconnected')
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if ((window as any).addLog) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          ;(window as any).addLog('SYSTEM', `Disconnected from ${socketUrl}`)
        }
      }

      setSocket(ws)
    } catch (error) {
      console.error('Failed to create WebSocket:', error)
      setConnectionStatus('Connection Failed')
    }
  }

  const handleDisconnect = (): void => {
    if (socket) {
      socket.close()
      setSocket(null)
      setIsConnected(false)
      setConnectionStatus('Disconnected')
    }
  }

  useEffect(() => {
    return () => {
      if (socket) {
        socket.close()
      }
    }
  }, [socket])

  const getStatusColor = (): string => {
    if (isConnected) return 'bg-green-500'
    if (connectionStatus === 'Connection Failed') return 'bg-red-500'
    return 'bg-gray-500'
  }

  return (
    <div className="bg-gray-900 h-full overflow-auto p-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-xl font-bold mb-6">Settings</h2>

        {/* Log Preferences */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-300">Log Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="auto-scroll"
                className="mr-3 h-4 w-4 rounded bg-gray-700 border-gray-600"
                checked={autoScroll}
                onChange={(e) => setAutoScroll(e.target.checked)}
              />
              <label htmlFor="auto-scroll" className="cursor-pointer">
                Auto-scroll to bottom
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="timestamps"
                className="mr-3 h-4 w-4 rounded bg-gray-700 border-gray-600"
                checked={showTimestamps}
                onChange={(e) => setShowTimestamps(e.target.checked)}
              />
              <label htmlFor="timestamps" className="cursor-pointer">
                Show timestamps
              </label>
            </div>
          </div>
        </div>

        {/* Socket Connection */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-300">Socket Connection</h3>
          <div className="space-y-4">
            <div>
              <label htmlFor="socket-url" className="block mb-2 text-sm font-medium">
                Socket URL
              </label>
              <input
                type="text"
                id="socket-url"
                className="bg-gray-700 border border-gray-600 text-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                placeholder="ws://localhost:3000"
                value={socketUrl}
                onChange={(e) => setSocketUrl(e.target.value)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex space-x-4">
                <button
                  onClick={handleConnect}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-sm font-medium transition-colors"
                  disabled={isConnected}
                >
                  Connect
                </button>
                <button
                  onClick={handleDisconnect}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded text-sm font-medium transition-colors"
                  disabled={!isConnected}
                >
                  Disconnect
                </button>
              </div>
              <div id="connection-status" className="text-sm text-gray-400">
                <span className="flex items-center">
                  <span className={`h-2 w-2 rounded-full ${getStatusColor()} mr-2`}></span>
                  {connectionStatus}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-300">Appearance</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 text-sm font-medium">Theme</label>
              <select className="bg-gray-700 border border-gray-600 text-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5">
                <option>Dark</option>
                <option>Light</option>
                <option>System</option>
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">Font Size</label>
              <select className="bg-gray-700 border border-gray-600 text-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5">
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
