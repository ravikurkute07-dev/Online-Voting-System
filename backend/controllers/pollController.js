import asyncHandler from 'express-async-handler';
import Poll from '../models/Poll.js';

const getPolls = asyncHandler(async (req, res) => {
  const polls = await Poll.find().sort({ isOpen: -1, createdAt: -1 });
  res.json(polls);
});

const getPoll = asyncHandler(async (req, res) => {
  const poll = await Poll.findById(req.params.id);
  if (!poll) {
    res.status(404);
    throw new Error('Poll not found');
  }
  res.json(poll);
});

const createPoll = asyncHandler(async (req, res) => {
  const { title, description, options } = req.body;

  if (!title || !description || !Array.isArray(options) || options.length < 2) {
    res.status(400);
    throw new Error('Title, description, and at least two options are required');
  }

  const poll = await Poll.create({
    title,
    description,
    options: options.map((text) => ({ text, votes: 0 })),
    createdBy: req.user.username,
  });

  res.status(201).json(poll);
});

const castVote = asyncHandler(async (req, res) => {
  const poll = await Poll.findById(req.params.id);
  if (!poll) {
    res.status(404);
    throw new Error('Poll not found');
  }
  if (!poll.isOpen) {
    res.status(400);
    throw new Error('Poll is closed');
  }
  if (poll.voters.includes(req.user._id)) {
    res.status(400);
    throw new Error('You have already voted');
  }

  const option = poll.options.id(req.body.optionId);
  if (!option) {
    res.status(400);
    throw new Error('Option not found');
  }

  option.votes += 1;
  poll.voters.push(req.user._id);
  await poll.save();

  res.json(poll);
});

const closePoll = asyncHandler(async (req, res) => {
  const poll = await Poll.findById(req.params.id);
  if (!poll) {
    res.status(404);
    throw new Error('Poll not found');
  }

  poll.isOpen = false;
  await poll.save();

  res.json(poll);
});

export { getPolls, getPoll, createPoll, castVote, closePoll };
