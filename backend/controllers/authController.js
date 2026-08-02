import asyncHandler from 'express-async-handler';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', {
    expiresIn: '7d',
  });
};

const isValidEmail = (value) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};

const createVerificationCode = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const getContactQuery = (contact) => {
  if (isValidEmail(contact)) {
    return { email: contact.toLowerCase() };
  }
  return null;
};

const register = asyncHandler(async (req, res) => {
  const { username, role, password, contact } = req.body;
  if (!username || !role || !password || !contact) {
    res.status(400);
    throw new Error('Username, role, password, and contact are required');
  }

  const query = getContactQuery(contact.trim());
  if (!query) {
    res.status(400);
    throw new Error('Contact must be a valid email address');
  }

  const existing = await User.findOne({
    $or: [{ username: username.trim() }, query],
  });

  if (existing) {
    res.status(400);
    throw new Error('A user already exists with that username or contact');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const verificationCode = createVerificationCode();

  const user = await User.create({
    username: username.trim(),
    role,
    password: hashedPassword,
    ...query,
    verificationCode,
  });

  res.status(201).json({
    id: user._id,
    username: user.username,
    role: user.role,
    contact: user.email,
    verificationPending: true,
    verificationCode,
  });
});

const login = asyncHandler(async (req, res) => {
  const { contact, password } = req.body;
  if (!contact || !password) {
    res.status(400);
    throw new Error('Contact and password are required');
  }

  const query = getContactQuery(contact.trim());
  if (!query) {
    res.status(400);
    throw new Error('Contact must be a valid email address');
  }

  const user = await User.findOne(query);
  if (!user) {
    res.status(401);
    throw new Error('Invalid credentials');
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    res.status(401);
    throw new Error('Invalid credentials');
  }

  if (!user.isVerified) {
    res.status(403).json({
      message: 'Email verification required',
      requiresVerification: true,
      contact: user.email,
      verificationCode: user.verificationCode,
    });
    return;
  }

  res.json({
    id: user._id,
    username: user.username,
    role: user.role,
    contact: user.email,
    token: generateToken(user._id),
  });
});

const verifyContact = asyncHandler(async (req, res) => {
  const { contact, code } = req.body;
  if (!contact || !code) {
    res.status(400);
    throw new Error('Contact and verification code are required');
  }

  const query = getContactQuery(contact.trim());
  if (!query) {
    res.status(400);
    throw new Error('Contact must be a valid email address');
  }

  const user = await User.findOne(query);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  if (user.verificationCode !== code) {
    res.status(400);
    throw new Error('Invalid verification code');
  }

  user.isVerified = true;
  user.verificationCode = null;
  await user.save();

  res.json({
    id: user._id,
    username: user.username,
    role: user.role,
    contact: user.email,
    token: generateToken(user._id),
  });
});

const resendVerification = asyncHandler(async (req, res) => {
  const { contact } = req.body;
  if (!contact) {
    res.status(400);
    throw new Error('Contact is required');
  }

  const query = getContactQuery(contact.trim());
  if (!query) {
    res.status(400);
    throw new Error('Contact must be a valid email address');
  }

  const user = await User.findOne(query);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  if (user.isVerified) {
    res.status(400);
    throw new Error('Contact is already verified');
  }

  user.verificationCode = createVerificationCode();
  await user.save();

  res.json({
    contact: user.email,
    verificationCode: user.verificationCode,
  });
});

export { register, login, verifyContact, resendVerification };
