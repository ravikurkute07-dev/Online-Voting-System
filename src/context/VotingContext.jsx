import React, { createContext, useContext, useState, useEffect } from 'react';
import * as api from '../services/api';

const VotingContext = createContext();

export const useVoting = () => useContext(VotingContext);

export const VotingProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('voter_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [polls, setPolls] = useState(() => {
    const saved = localStorage.getItem('voter_polls');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        title: 'Favorite Programming Language',
        description: 'Which language do you prefer for web development?',
        options: [
          { id: 'opt1', text: 'JavaScript', votes: 12 },
          { id: 'opt2', text: 'Python', votes: 8 },
          { id: 'opt3', text: 'Rust', votes: 5 },
          { id: 'opt4', text: 'Go', votes: 3 }
        ],
        isOpen: true,
        createdBy: 'Admin',
        createdAt: new Date().toISOString(),
        voters: []
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('voter_polls', JSON.stringify(polls));
  }, [polls]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('voter_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('voter_user');
    }
  }, [currentUser]);

  const register = async ({ username, role, password, contact }) => {
    return await api.register({ username, role, password, contact });
  };

  const login = async ({ contact, password }) => {
    const response = await api.login({ contact, password });
    setCurrentUser(response);
    return response;
  };

  const verifyCode = async ({ contact, code }) => {
    const response = await api.verifyContact({ contact, code });
    setCurrentUser(response);
    return response;
  };

  const resendCode = async (contact) => {
    return await api.resendVerification({ contact });
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const createPoll = (title, description, optionsArray) => {
    const newPoll = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description,
      options: optionsArray.map(opt => ({ id: Math.random().toString(36).substr(2, 5), text: opt, votes: 0 })),
      isOpen: true,
      createdBy: currentUser?.username || 'Admin',
      createdAt: new Date().toISOString(),
      voters: []
    };
    setPolls([...polls, newPoll]);
  };

  const castVote = (pollId, optionId) => {
    setPolls(prevPolls => prevPolls.map(poll => {
      if (poll.id === pollId) {
        if (poll.voters.includes(currentUser?.id)) return poll;

        return {
          ...poll,
          voters: [...poll.voters, currentUser?.id],
          options: poll.options.map(opt => 
            opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
          )
        };
      }
      return poll;
    }));
  };

  const closePoll = (pollId) => {
    setPolls(prevPolls => prevPolls.map(poll => 
      poll.id === pollId ? { ...poll, isOpen: false } : poll
    ));
  };

  const value = {
    currentUser,
    polls,
    register,
    login,
    verifyCode,
    resendCode,
    logout,
    createPoll,
    castVote,
    closePoll
  };

  return (
    <VotingContext.Provider value={value}>
      {children}
    </VotingContext.Provider>
  );
};
