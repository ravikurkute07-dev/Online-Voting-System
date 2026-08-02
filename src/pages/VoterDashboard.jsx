import React from 'react';
import { useVoting } from '../context/VotingContext';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock, Unlock, Users, BarChart3 } from 'lucide-react';

export default function VoterDashboard() {
  const { polls, castVote, currentUser } = useVoting();

  const availablePolls = polls.filter((poll) => poll.isOpen);
  const closedPolls = polls.filter((poll) => !poll.isOpen);
  const totalVotes = polls.reduce((sum, poll) => sum + poll.options.reduce((count, option) => count + option.votes, 0), 0);

  return (
    <div className="space-y-10">
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-text-muted">Voter dashboard</p>
            <h1 className="mt-3 text-4xl font-bold">Hello, {currentUser.username}</h1>
            <p className="mt-3 max-w-2xl text-text-muted leading-7">
              Cast your vote, follow live poll progress, and view results with a modern voter experience.
            </p>
          </div>
          <div className="inline-flex items-center gap-3 rounded-3xl bg-white/5 px-6 py-4 border border-white/10">
            <CheckCircle2 className="w-6 h-6 text-secondary" />
            <span className="font-semibold">Vote securely</span>
          </div>
        </div>

        <div className="grid gap-4 mt-8 md:grid-cols-3">
          <div className="metric-card">
            <span className="text-sm text-text-muted">Open polls</span>
            <div className="mt-4 flex items-center justify-between gap-3">
              <h2 className="text-3xl font-semibold">{availablePolls.length}</h2>
              <Unlock className="w-6 h-6 text-success" />
            </div>
          </div>
          <div className="metric-card">
            <span className="text-sm text-text-muted">Votes cast</span>
            <div className="mt-4 flex items-center justify-between gap-3">
              <h2 className="text-3xl font-semibold">{totalVotes}</h2>
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
          </div>
          <div className="metric-card">
            <span className="text-sm text-text-muted">Closed polls</span>
            <div className="mt-4 flex items-center justify-between gap-3">
              <h2 className="text-3xl font-semibold">{closedPolls.length}</h2>
              <Lock className="w-6 h-6 text-danger" />
            </div>
          </div>
        </div>
      </motion.section>

      <section className="glass-card p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold">Active polls</h2>
            <p className="text-text-muted mt-2">Select a poll below to cast your vote.</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-success/15 px-4 py-2 text-sm text-success">
            <Users className="w-4 h-4" />
            {availablePolls.length} open now
          </span>
        </div>

        {availablePolls.length === 0 ? (
          <div className="p-6 rounded-3xl bg-white/5 text-text-muted">
            There are currently no open polls available. Please check back later.
          </div>
        ) : (
          <div className="space-y-6">
            {availablePolls.map((poll) => {
              const hasVoted = poll.voters.includes(currentUser.id);
              const totalPollVotes = poll.options.reduce((sum, option) => sum + option.votes, 0);

              return (
                <article key={poll.id} className="glass p-6 rounded-3xl border border-white/10">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold">{poll.title}</h3>
                      <p className="text-text-muted mt-2">{poll.description}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-success/15 px-4 py-2 text-sm text-success">
                      <Unlock className="w-4 h-4" />
                      Open for voting
                    </span>
                  </div>

                  <div className="mt-6 grid gap-4 md:grid-cols-[1fr_0.4fr]">
                    <div className="space-y-3">
                      {poll.options.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => castVote(poll.id, option.id)}
                          disabled={hasVoted}
                          className={`w-full text-left p-4 rounded-3xl border transition ${hasVoted ? 'bg-white/5 border-white/10 cursor-not-allowed text-text-muted' : 'bg-white/10 border-white/20 hover:border-primary hover:bg-white/15'}`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{option.text}</span>
                            <span className="text-sm text-text-muted">{option.votes}</span>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="rounded-3xl bg-white/5 p-5 border border-white/10">
                      <p className="text-sm text-text-muted">Total votes cast</p>
                      <p className="mt-2 text-3xl font-semibold">{totalPollVotes}</p>
                      <p className="mt-3 text-sm text-text-muted">
                        {hasVoted ? 'You already voted in this poll.' : 'Tap an option to vote.'}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {closedPolls.length > 0 && (
        <section className="glass-card p-8">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl">Closed poll results</h2>
              <p className="text-text-muted mt-2">Review results from polls that have completed voting.</p>
            </div>
          </div>

          <div className="space-y-6">
            {closedPolls.map((poll) => {
              const totalPollVotes = poll.options.reduce((sum, option) => sum + option.votes, 0);
              return (
                <article key={poll.id} className="glass p-6 rounded-3xl border border-white/10">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold">{poll.title}</h3>
                      <p className="text-text-muted mt-2">{poll.description}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-danger/15 px-4 py-2 text-sm text-danger">
                      <Lock className="w-4 h-4" />
                      Closed
                    </span>
                  </div>

                  <div className="mt-6 space-y-4">
                    {poll.options.map((option) => {
                      const votePercent = totalPollVotes === 0 ? 0 : Math.round((option.votes / totalPollVotes) * 100);
                      return (
                        <div key={option.id} className="space-y-1">
                          <div className="flex items-center justify-between text-sm text-text-muted">
                            <span>{option.text}</span>
                            <span>{option.votes} votes</span>
                          </div>
                          <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                            <div className="h-full rounded-full bg-secondary" style={{ width: `${votePercent}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
