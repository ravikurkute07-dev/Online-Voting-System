import React from 'react';
import { VotingProvider, useVoting } from './context/VotingContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import VoterDashboard from './pages/VoterDashboard';
import { Toaster } from 'react-hot-toast';

function AppContent() {
  const { currentUser } = useVoting();

  if (!currentUser) {
    return <Login />;
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {currentUser.role === 'admin' ? (
          <AdminDashboard />
        ) : (
          <VoterDashboard />
        )}
      </main>
      <Toaster position="bottom-right" toastOptions={{
        style: {
          background: '#1f2937',
          color: '#fff',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        },
      }} />
    </div>
  );
}

function App() {
  return (
    <VotingProvider>
      <AppContent />
    </VotingProvider>
  );
}

export default App;
