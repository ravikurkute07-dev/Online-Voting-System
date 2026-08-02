import React from 'react';
import { useVoting } from '../context/VotingContext';
import { LogOut, Vote, User, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const { currentUser, logout } = useVoting();

  if (!currentUser) return null;

  return (
    <nav className="glass sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between max-w-6xl">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/20 rounded-xl">
            <Vote className="w-6 h-6 text-primary" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Voter<span className="gradient-text">Stream</span>
          </span>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
            {currentUser.role === 'admin' ? (
              <ShieldCheck className="w-4 h-4 text-primary" />
            ) : (
              <User className="w-4 h-4 text-secondary" />
            )}
            <span className="text-sm font-medium">{currentUser.username}</span>
            <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-white/10 text-text-muted">
              {currentUser.role}
            </span>
          </div>
          
          <button 
            onClick={logout}
            className="p-2 hover:bg-white/5 rounded-full text-text-muted hover:text-danger transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
}
