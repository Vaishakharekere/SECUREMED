import { useEffect, useState } from "react"
import { triggerEmergency } from "../api"

export default function EmergencyAccess() {
  const [active, setActive] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!active) return

    const timer = setInterval(() => {
      setSeconds(s => Math.max(s - 1, 0))
    }, 1000)

    return () => clearInterval(timer)
  }, [active])

  // Auto-deactivate when time ends
  useEffect(() => {
    if (seconds === 0 && active) {
      setActive(false)
    }
  }, [seconds, active])

  const triggerEmergencyAccess = async () => {
    try {
      await triggerEmergency()
      setSeconds(4 * 60 * 60) // 4 hours
      setActive(true)
      setError(null)
    } catch (e) {
      setError("Failed to activate emergency access")
    }
  }

  return (
    <div className="mt-12 rounded-xl border border-red-200 bg-red-50 p-6 text-center">
      <div className="relative mx-auto mb-4 h-24 w-24">
        {active && (
          <span className="absolute inset-0 rounded-full bg-red-400 opacity-30 animate-ping" />
        )}
        <span className="absolute inset-0 rounded-full border-4 border-red-500" />
      </div>

      <button
        onClick={triggerEmergencyAccess}
        disabled={active}
        className="rounded-lg bg-red-600 px-6 py-2 text-white hover:bg-red-700 disabled:opacity-50"
      >
        🚨 Emergency Access
      </button>

      {error && (
        <p className="mt-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {active && (
        <p className="mt-4 font-medium text-red-600">
          Emergency access active —{" "}
          {Math.floor(seconds / 3600)}h{" "}
          {Math.floor((seconds % 3600) / 60)}m remaining
        </p>
      )}
    </div>
  )
}
