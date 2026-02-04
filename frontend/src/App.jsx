import Sidebar from "./components/Sidebar"
import MedicalTimeline from "./components/MedicalTimeline"
import EmergencyAccess from "./components/EmergencyAccess"

import { rawRecords } from "./data/mockData"
import { normalizeRecords } from "./utils/normalize"

const records = normalizeRecords(rawRecords)

export default function App() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1 p-10">
        <h1 className="text-3xl font-semibold text-slate-800 mb-8">
          Patient Medical Timeline
        </h1>

        <MedicalTimeline records={records} />

        <EmergencyAccess />
      </main>
    </div>
  )
}
