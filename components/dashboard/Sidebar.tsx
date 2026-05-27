"use client";

export default function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-64 h-full bg-white border-r border-slate-200 p-5">
      {/* Dashboard App Branding Logo */}
      <div className="flex items-center space-x-2 pb-6 border-b border-slate-100">
        <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
          S
        </div>
        <span className="font-bold text-lg tracking-tight">TaskManager</span>
      </div>

      {/* Navigation Links List */}
      <nav className="flex-1 mt-6 space-y-1">
        <a href="#" className="flex items-center px-3 py-2 text-sm font-medium bg-indigo-50 text-indigo-700 rounded-lg">
          📋 Dashboard
        </a>
        <a href="#" className="flex items-center px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors">
          ⚙️ Settings
        </a>
      </nav>

      {/* Workspace Footer Profile Block */}
      <div className="pt-4 border-t border-slate-100 flex items-center space-x-3">
        <div className="h-9 w-9 rounded-full bg-slate-200 flex items-center justify-center font-semibold text-sm">
          S
        </div>
        <div>
          <p className="text-sm font-medium text-slate-700">Student Account</p>
          <p className="text-xs text-slate-400">Workspace View</p>
        </div>
      </div>
    </aside>
  );
}