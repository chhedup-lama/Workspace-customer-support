import { useState } from 'react';
import useAppStore from '../../store/useAppStore';
import Avatar from '../shared/Avatar';

const NAV_ITEMS = ['Favorites', 'History', 'Workspaces', 'CSM/FSM Workspace'];

export default function Header() {
  const { currentUser, availableUsers, setCurrentUser } = useAppStore();
  const [open, setOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('CSM/FSM Workspace');

  const roleBadge = {
    Agent:      'bg-blue-900 text-blue-200',
    Supervisor: 'bg-amber-900 text-amber-200',
  }[currentUser.role] || 'bg-purple-900 text-purple-200';

  return (
    <header className="bg-topbar text-white shrink-0">
      {/* Top strip */}
      <div className="flex items-center h-9 px-4 border-b border-white/10">
        {/* Logo */}
        <div className="flex items-center gap-2 mr-6">
          <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
            <span className="text-white font-bold text-xs">L</span>
          </div>
          <span className="font-semibold text-sm tracking-tight text-white">Lumora</span>
        </div>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-0.5 flex-1">
          {NAV_ITEMS.map(item => (
            <button
              key={item}
              onClick={() => setActiveNav(item)}
              className={`text-xs px-3 py-1.5 rounded transition-colors ${
                activeNav === item
                  ? 'bg-white/20 text-white font-semibold'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Search */}
        <div className="hidden md:flex items-center bg-white/10 border border-white/20 rounded px-2.5 py-1 gap-2 w-48 mr-4">
          <svg className="w-3 h-3 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            placeholder="Search..."
            className="bg-transparent text-xs text-white placeholder:text-white/40 focus:outline-none w-full"
          />
        </div>

        {/* User */}
        <div className="relative">
          <button
            onClick={() => setOpen(o => !o)}
            className="flex items-center gap-2 hover:bg-white/10 px-2 py-1 rounded transition-colors"
          >
            <Avatar initials={currentUser.avatar} size="sm" />
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-white leading-tight">{currentUser.name}</p>
              <p className={`text-2xs px-1 rounded font-medium ${roleBadge}`}>{currentUser.role}</p>
            </div>
            <svg className="w-3 h-3 text-white/50 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {open && (
            <div className="absolute right-0 top-full mt-1 w-60 bg-surface border border-border rounded shadow-lg z-50 overflow-hidden">
              <div className="px-3 py-2 bg-raised border-b border-border">
                <p className="section-label">Switch View As</p>
              </div>
              {availableUsers.map(user => (
                <button
                  key={user.id}
                  onClick={() => { setCurrentUser(user); setOpen(false); }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 hover:bg-raised transition-colors text-left ${
                    currentUser.id === user.id ? 'bg-primary-light' : ''
                  }`}
                >
                  <Avatar initials={user.avatar} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-ink truncate">{user.name}</p>
                    <p className="text-2xs text-muted truncate">{user.role}</p>
                  </div>
                  {currentUser.id === user.id && (
                    <svg className="w-3.5 h-3.5 text-primary shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
