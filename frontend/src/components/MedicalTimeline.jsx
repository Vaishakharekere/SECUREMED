import { useEffect, useState } from "react"
import { fetchRecords } from "../api"

export default function MedicalTimeline() {
  const [records, setRecords] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchRecords()
      .then(setRecords)
      .catch(() => {
        setError("🔒 Records are locked — consent required")
      })
  }, [])

  // 🔒 LOCKED STATE UI
  if (error) {
    return (
      <div className="rounded-xl border border-yellow-300 bg-yellow-50 p-6 text-center text-yellow-800">
        {error}
      </div>
    )
  }

  // ⏳ LOADING STATE
  if (!records.length) {
    return (
      <div className="text-center text-slate-400">
        Loading records…
      </div>
    )
  }

  // ✅ NORMAL TIMELINE
  return (
    <div className="space-y-6">
      {records.map((r) => (
        <div
          key={r._id}
          className="rounded-xl border bg-white p-6 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-800">
              {r.recordType}
            </h3>
            <span className="rounded bg-slate-100 px-3 py-1 text-sm">
              🔒 Encrypted
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-600">
            Source: {r.source}
          </p>

          <p className="text-xs text-slate-400">
            {new Date(r.date).toDateString()}
          </p>
        </div>
      ))}
    </div>
  )
}
