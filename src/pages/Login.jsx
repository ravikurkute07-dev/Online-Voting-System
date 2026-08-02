import React, { useState } from 'react';
import { useVoting } from '../context/VotingContext';
import { ShieldCheck, User, ArrowRight, Vote, Mail, RefreshCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Login() {
  const { login, register, verifyCode, resendCode } = useVoting();
  const [mode, setMode] = useState('login');
  const [role, setRole] = useState('voter');
  const [username, setUsername] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [verificationContact, setVerificationContact] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const resetMessages = () => {
    setError('');
    setMessage('');
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    resetMessages();
    try {
      await login({ contact, password });
    } catch (err) {
      if (err.requiresVerification) {
        setVerificationContact(err.contact);
        setMode('verify');
        setMessage('Verification is required before you can log in. Enter the code sent to your contact.');
      } else {
        setError(err.message || 'Login failed');
      }
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    resetMessages();
    try {
      const response = await register({ username, role, password, contact });
      setVerificationContact(response.contact);
      setMode('verify');
      setMessage(`A verification code has been sent to ${response.contact}. Enter it below to continue.`);
    } catch (err) {
      setError(err.message || 'Registration failed');
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    resetMessages();
    try {
      await verifyCode({ contact: verificationContact, code });
    } catch (err) {
      setError(err.message || 'Verification failed');
    }
  };

  const handleResendCode = async () => {
    resetMessages();
    try {
      const response = await resendCode(verificationContact || contact);
      setMessage(`A new verification code has been sent to ${response.contact}.`);
    } catch (err) {
      setError(err.message || 'Resend failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.2),transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.18),transparent_30%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-3xl p-10 relative z-10"
      >
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-start">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-primary/15 rounded-3xl">
                <Vote className="w-7 h-7 text-primary" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-text-muted">Online Voting</p>
                <h1 className="text-4xl font-bold tracking-tight">Password login with email verification</h1>
              </div>
            </div>
            <p className="text-text-muted leading-7">
              Register with your preferred contact to receive a verification code and login securely to your dashboard.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="metric-card">
                <p className="text-xs text-text-muted uppercase">Secure auth</p>
                <p className="mt-2 font-semibold">Password protected login for voters and admins.</p>
              </div>
              <div className="metric-card">
                <p className="text-xs text-text-muted uppercase">Contact verification</p>
                <p className="mt-2 font-semibold">Email verification ensures account ownership.</p>
              </div>
            </div>
          </div>

          <div className="glass-card bg-[#0b1120] p-8 border border-white/10">
            <div className="flex flex-col gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-semibold">{mode === 'login' ? 'Sign in' : mode === 'register' ? 'Create account' : 'Verify contact'}</h2>
                <p className="text-text-muted mt-2">
                  {mode === 'login'
                    ? 'Log in with your password and verified contact.'
                    : mode === 'register'
                    ? 'Register with username, password, and email only.'
                    : 'Enter the verification code sent to your email.'}
                </p>
              </div>

              {mode !== 'verify' && (
                <div className="flex items-center gap-2 rounded-3xl bg-white/5 p-3 border border-white/10">
                  <div className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                    {mode === 'login' ? 'Existing account' : 'New account'}
                  </div>
                  <button
                    type="button"
                    onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                    className="ml-auto text-sm text-secondary hover:underline"
                  >
                    Switch to {mode === 'login' ? 'register' : 'log in'}
                  </button>
                </div>
              )}
            </div>

            {(error || message) && (
              <div className={`rounded-3xl p-4 ${error ? 'bg-danger/10 text-danger' : 'bg-success/10 text-success'}`}>
                {error || message}
              </div>
            )}

            {mode === 'verify' ? (
              <form onSubmit={handleVerifySubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-muted ml-1">Verification code</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter the 6-digit code"
                    className="input-field"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-primary w-full py-4 justify-center text-lg">
                  Verify now
                </button>

                <button
                  type="button"
                  onClick={handleResendCode}
                  className="btn btn-outline w-full py-4 text-sm"
                >
                  <RefreshCcw className="w-4 h-4" />
                  Resend code
                </button>
              </form>
            ) : (
              <form onSubmit={mode === 'login' ? handleLoginSubmit : handleRegisterSubmit} className="space-y-6">
                {mode === 'register' && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-muted ml-1">Username</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Johnson"
                      className="input-field"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-muted ml-1">Email address</label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="Your email address"
                      className="input-field pl-12"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                    />
                    <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-text-muted">
                      <Mail className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-muted ml-1">Password</label>
                  <input
                    type="password"
                    required
                    placeholder="Choose a strong password"
                    className="input-field"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-primary w-full py-4 justify-center text-lg">
                  {mode === 'login' ? 'Sign in' : 'Create account'}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </form>
            )}

            <div className="mt-8 text-sm text-text-muted space-y-2">
              <p>
                {mode === 'register'
                  ? 'Your account will be protected by password and verified through email.'
                  : 'Use your verified email and password to access the dashboard.'}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
