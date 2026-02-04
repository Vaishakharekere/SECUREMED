export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-slate-100 p-6">
      <h2 className="text-2xl font-semibold mb-10">SecureMed</h2>

      <nav className="space-y-5 text-sm">
        <div className="cursor-pointer hover:text-blue-400">
          My Records
        </div>
        <div className="cursor-pointer hover:text-blue-400">
          Access Logs
        </div>
        <div className="cursor-pointer hover:text-blue-400">
          Settings
        </div>
      </nav>
    </aside>
  )
}
