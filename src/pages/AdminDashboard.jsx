import React, { useState } from 'react';
import { useVoting } from '../context/VotingContext';
import { motion } from 'framer-motion';
import { PlusCircle, Lock, Unlock, BarChart3, Users, CheckCircle2 } from 'lucide-react';

export default function AdminDashboard() {
  const { polls, createPoll, closePoll } = useVoting();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [options, setOptions] = useState(['', '']);

  const openPolls = polls.filter((poll) => poll.isOpen);
  const closedPolls = polls.filter((poll) => !poll.isOpen);
  const totalVotes = polls.reduce((sum, poll) => sum + poll.options.reduce((count, option) => count + option.votes, 0), 0);

  const handleAddOption = () => {
    setOptions([...options, '']);
  };

  const handleOptionChange = (index, value) => {
    setOptions(options.map((opt, idx) => (idx === index ? value : opt)));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validOptions = options
      .map((opt) => opt.trim())
      .filter(Boolean);

    if (!title.trim() || !description.trim() || validOptions.length < 2) {
      return;
    }

    createPoll(title.trim(), description.trim(), validOptions);
    setTitle('');
    setDescription('');
    setOptions(['', '']);
  };

  return (
    <div className="space-y-10">
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-text-muted">Admin panel</p>
            <h1 className="mt-3 text-4xl font-bold">Professional voting dashboard</h1>
            <p className="mt-3 max-w-2xl text-text-muted leading-7">
              Monitor poll performance, manage voting sessions, and launch new polls from a consolidated admin workspace.
            </p>
          </div>
          <div className="inline-flex items-center gap-3 rounded-3xl bg-white/5 px-6 py-4 border border-white/10">
            <PlusCircle className="w-6 h-6 text-primary" />
            <span className="font-semibold">Create polls with ease</span>
          </div>
        </div>

        <div className="grid gap-4 mt-8 md:grid-cols-2 xl:grid-cols-4">
          <div className="metric-card">
            <span className="text-sm text-text-muted">Total polls</span>
            <div className="mt-4 flex items-center justify-between gap-3">
              <h2 className="text-3xl font-semibold">{polls.length}</h2>
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
          </div>
          <div className="metric-card">
            <span className="text-sm text-text-muted">Open polls</span>
            <div className="mt-4 flex items-center justify-between gap-3">
              <h2 className="text-3xl font-semibold">{openPolls.length}</h2>
              <Unlock className="w-6 h-6 text-success" />
            </div>
          </div>
          <div className="metric-card">
            <span className="text-sm text-text-muted">Closed polls</span>
            <div className="mt-4 flex items-center justify-between gap-3">
              <h2 className="text-3xl font-semibold">{closedPolls.length}</h2>
              <Lock className="w-6 h-6 text-danger" />
            </div>
          </div>
          <div className="metric-card">
            <span className="text-sm text-text-muted">Total votes</span>
            <div className="mt-4 flex items-center justify-between gap-3">
              <h2 className="text-3xl font-semibold">{totalVotes}</h2>
              <Users className="w-6 h-6 text-secondary" />
            </div>
          </div>
        </div>
      </motion.section>

      <section className="glass-card p-8">
        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold">Launch a new poll</h2>
                <p className="text-text-muted mt-2">Create a new voting session for your community.</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm text-primary">
                <CheckCircle2 className="w-4 h-4" />
                Ready to publish
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm text-text-muted">Poll title</label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="input-field mt-2"
                    placeholder="Example: Best frontend framework"
                  />
                </div>
                <div>
                  <label className="text-sm text-text-muted">Description</label>
                  <input
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="input-field mt-2"
                    placeholder="Brief description for voters"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-sm text-text-muted">Options</label>
                {options.map((option, index) => (
                  <input
                    key={index}
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    className="input-field"
                    placeholder={`Option ${index + 1}`}
                  />
                ))}
                <button
                  type="button"
                  onClick={handleAddOption}
                  className="btn btn-outline"
                >
                  Add another option
                </button>
              </div>

              <button type="submit" className="btn btn-primary">
                Publish poll
              </button>
            </form>
          </div>

          <div className="rounded-3xl bg-white/5 border border-white/10 p-6">
            <h3 className="text-xl font-semibold">Quick actions</h3>
            <p className="text-text-muted mt-3">Manage polls, close voting sessions, and keep voters engaged in one place.</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-[#0b1120] p-4">
                <p className="text-sm text-text-muted">Open polls</p>
                <p className="mt-2 text-3xl font-semibold">{openPolls.length}</p>
              </div>
              <div className="rounded-3xl bg-[#0b1120] p-4">
                <p className="text-sm text-text-muted">Closed polls</p>
                <p className="mt-2 text-3xl font-semibold">{closedPolls.length}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="glass-card p-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl">Poll management</h2>
            <p className="text-text-muted mt-2">Review all polls and close them when voting is complete.</p>
          </div>
        </div>

        <div className="space-y-6">
          {polls.length === 0 ? (
            <div className="p-6 rounded-3xl bg-white/5 text-text-muted">No polls created yet.</div>
          ) : (
            polls.map((poll) => {
              const totalVotesForPoll = poll.options.reduce((sum, option) => sum + option.votes, 0);

              return (
                <article key={poll.id} className="glass p-6 rounded-3xl border border-white/10">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold">{poll.title}</h3>
                      <p className="text-text-muted mt-2">{poll.description}</p>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm ${poll.isOpen ? 'bg-success/15 text-success' : 'bg-danger/15 text-danger'}">
                      {poll.isOpen ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                      {poll.isOpen ? 'Open' : 'Closed'}
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="space-y-4">
                      {poll.options.map((option) => {
                        const votePercent = totalVotesForPoll === 0 ? 0 : Math.round((option.votes / totalVotesForPoll) * 100);
                        return (
                          <div key={option.id} className="space-y-1">
                            <div className="flex items-center justify-between text-sm text-text-muted">
                              <span>{option.text}</span>
                              <span>{option.votes} votes</span>
                            </div>
                            <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                              <div className="h-full rounded-full bg-primary" style={{ width: `${votePercent}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="rounded-3xl bg-white/5 p-5 border border-white/10">
                      <p className="text-sm text-text-muted">Total voters</p>
                      <p className="mt-2 text-3xl font-semibold">{poll.voters.length}</p>
                      <p className="text-text-muted mt-2">Total votes cast: {totalVotesForPoll}</p>
                      <button
                        onClick={() => closePoll(poll.id)}
                        disabled={!poll.isOpen}
                        className="btn btn-outline mt-6 w-full"
                      >
                        Close voting
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
