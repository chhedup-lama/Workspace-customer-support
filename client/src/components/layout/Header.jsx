import { useState } from 'react';
import useAppStore from '../../store/useAppStore';
import Avatar from '../shared/Avatar';

export default function Header() {
  const { currentUser, availableUsers, setCurrentUser } = useAppStore();
  const [open, setOpen] = useState(false);

  const roleColor = {
    Agent: 'text-blue-600 bg-blue-50 border-blue-200',
    Supervisor: 'text-amber-700 bg-amber-50 border-amber-200',
  }[currentUser.role] || 'text-purple-700 bg-purple-50 border-purple-200';

  return (
    <header className="bg-white border-b border-border px-6 py-3 flex items-center justify-between shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-navy rounded-lg flex items-center justify-center">
          <span className="text-accent font-bold text-sm">L</span>
        </div>
        <div>
          <span className="text-navy font-bold text-base tracking-tight">Lumora</span>
          <span className="text-muted text-xs ml-2 font-normal">Support Workspace</span>
        </div>
      </div>

      {/* Centre nav */}
      <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-muted">
        <span className="text-navy border-b-2 border-accent pb-0.5">Inbox</span>
        <span className="hover:text-navy cursor-pointer">Reports</span>
        <span className="hover:text-navy cursor-pointer">Knowledge</span>
      </nav>

      {/* Role switcher */}
      <div className="relative">
        <button
          onClick={() => setOpen(o => !o)}
          className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-page transition-colors"
        >
          <Avatar initials={currentUser.avatar} size="sm" />
          <div className="text-left hidden sm:block">
            <p className="text-xs font-semibold text-navy leading-tight">{currentUser.name}</p>
            <p className={`text-xs font-semibold px-1.5 py-0.5 rounded border mt-0.5 inline-block ${roleColor}`}>
              {currentUser.role}
            </p>
          </div>
          <svg className="w-4 h-4 text-muted ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {open && (
          <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-border rounded-xl shadow-lg z-50 overflow-hidden">
            <div className="px-4 py-2 bg-page border-b border-border">
              <p className="text-xs font-semibold text-muted uppercase tracking-wide">Switch Role</p>
            </div>
            {availableUsers.map(user => (
              <button
                key={user.id}
                onClick={() => { setCurrentUser(user); setOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 hover:bg-page transition-colors text-left ${
                  currentUser.id === user.id ? 'bg-accent-light' : ''
                }`}
              >
                <Avatar initials={user.avatar} size="sm" />
                <div>
                  <p className="text-sm font-semibold text-navy">{user.name}</p>
                  <p className="text-xs text-muted">{user.role}</p>
                </div>
                {currentUser.id === user.id && (
                  <svg className="w-4 h-4 text-accent ml-auto" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
