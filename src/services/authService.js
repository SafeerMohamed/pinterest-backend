import User from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';
import { AppError } from '../middleware/errorHandler.js';

export const registerUser = async ({ name, username, email, password }) => {
  const exists = await User.findOne({ $or: [{ email }, { username }] });
  if (exists) {
    if (exists.email === email) throw new AppError('Email already registered', 400);
    throw new AppError('Username already taken', 400);
  }

  const user = await User.create({ name, username, email, password });
  const token = generateToken(user._id);
  return { user: formatAuthUser(user), token };
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }
  const token = generateToken(user._id);
  return { user: formatAuthUser(user), token };
};

const formatAuthUser = (user) => {
  const json = user.toObject ? user.toObject() : user;
  delete json.password;
  return {
    ...json,
    followersCount: user.followers?.length || 0,
    followingCount: user.following?.length || 0,
  };
};

export const getCurrentUser = async (userId) => {
  const user = await User.findById(userId).select('-password');
  if (!user) throw new AppError('User not found', 404);
  return formatAuthUser(user);
};
