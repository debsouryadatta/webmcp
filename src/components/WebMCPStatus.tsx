import { useEffect, useState } from 'react'
import { Cpu } from 'lucide-react'

export default function WebMCPStatus() {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(
    'loading',
  )
  const [toolCount, setToolCount] = useState(0)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    import('@mcp-b/global')
      .then(() => import('../lib/webmcp'))
      .then(({ registerWebMCPTools }) => registerWebMCPTools())
      .then((count) => {
        setToolCount(count)
        setStatus('ready')
      })
      .catch((err) => {
        setErrorMsg(String(err))
        setStatus('error')
      })
  }, [])

  return (
    <div className="fixed bottom-0 inset-x-0 bg-white text-gray-500 px-4 py-2 flex items-center justify-center gap-2 text-xs border-t border-gray-200 z-50">
      <Cpu size={14} className="text-gray-400" />
      <span className="font-medium">System Status:</span>
      {status === 'loading' && (
        <span className="text-gray-500 animate-pulse">
          Connecting...
        </span>
      )}
      {status === 'ready' && (
        <span className="text-gray-900">
          Connected ({toolCount} active)
        </span>
      )}
      {status === 'error' && (
        <span className="text-red-600" title={errorMsg}>
          Connection failed
        </span>
      )}
    </div>
  )
}
