import { useEffect, useRef, useState } from 'react'

interface LogEntry {
  level: 'INFO' | 'WARNING' | 'ERROR' | 'DEBUG' | 'VERBOSE' | 'SYSTEM'
  message: string
  timestamp: string
}

interface LogViewerProps {
  autoScroll: boolean
}

export default function LogViewer({ autoScroll }: LogViewerProps): React.JSX.Element {
  const [logs, setLogs] = useState<LogEntry[]>([
    { level: 'INFO', message: 'System initialized', timestamp: new Date().toISOString() },
    {
      level: 'WARNING',
      message: 'Cache size approaching limit',
      timestamp: new Date().toISOString()
    },
    {
      level: 'ERROR',
      message: 'Failed to connect to database',
      timestamp: new Date().toISOString()
    },
    {
      level: 'DEBUG',
      message: 'Processing request ID: 48732',
      timestamp: new Date().toISOString()
    },
    {
      level: 'INFO',
      message: 'User authenticated successfully',
      timestamp: new Date().toISOString()
    }
  ])
  const logContainerRef = useRef<HTMLDivElement>(null)

  const getLogColor = (level: string): string => {
    const colors = {
      INFO: 'text-green-400',
      WARNING: 'text-yellow-400',
      ERROR: 'text-red-400',
      DEBUG: 'text-blue-400',
      VERBOSE: 'text-gray-400',
      SYSTEM: 'text-purple-400'
    }
    return colors[level] || 'text-gray-400'
  }

  const formatTimestamp = (timestamp: string): string => {
    return new Date(timestamp).toISOString().substring(11, 23)
  }

  const addLog = (level: LogEntry['level'], message: string): void => {
    const newLog: LogEntry = {
      level,
      message,
      timestamp: new Date().toISOString()
    }
    setLogs((prev) => [...prev, newLog])
  }

  useEffect(() => {
    // Simulate random logs
    const interval = setInterval(() => {
      const levels: LogEntry['level'][] = ['INFO', 'WARNING', 'ERROR', 'DEBUG', 'VERBOSE']
      const randomLevel = levels[Math.floor(Math.random() * levels.length)]
      const randomMessage = `Sample log message ${Math.floor(Math.random() * 10000)}`
      addLog(randomLevel, randomMessage)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (autoScroll && logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight
    }
  }, [logs, autoScroll])

  // Expose addLog to window for WebSocket integration
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(window as any).addLog = addLog
  }, [])

  return (
    <div ref={logContainerRef} className="bg-gray-900 h-full overflow-auto p-4 font-mono text-sm">
      {logs.map((log, index) => (
        <div key={index} className={`log-entry ${getLogColor(log.level)} py-0.5`}>
          [{log.level}] {formatTimestamp(log.timestamp)} - {log.message}
        </div>
      ))}
    </div>
  )
}
