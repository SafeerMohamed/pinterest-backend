import User from '../models/User.js';
import { AppError } from '../middleware/errorHandler.js';

const formatPublicProfile = (user, viewerId = null) => {
  const followers = user.followers || [];
  const following = user.following || [];

  let isFollowing = false;
  if (viewerId && user._id.toString() !== viewerId.toString()) {
    isFollowing = followers.some((id) => id.toString() === viewerId.toString());
  }

  const { followers: _f, following: _fo, password, ...rest } = user;

  return {
    ...rest,
    followersCount: followers.length,
    followingCount: following.length,
    isFollowing,
  };
};

export const getUserProfile = async (username, viewerId = null) => {
  const user = await User.findOne({ username: username.toLowerCase() })
    .select('-password')
    .lean();
  if (!user) throw new AppError('User not found', 404);
  return formatPublicProfile(user, viewerId);
};

export const updateUserProfile = async (userId, updates) => {
  const allowed = ['name', 'bio', 'website', 'location', 'avatar', 'coverImage'];
  const filtered = {};
  allowed.forEach((key) => {
    if (updates[key] !== undefined) filtered[key] = updates[key];
  });

  const user = await User.findByIdAndUpdate(userId, filtered, {
    new: true,
    runValidators: true,
  }).select('-password');

  if (!user) throw new AppError('User not found', 404);
  const json = user.toPublicJSON();
  return formatPublicProfile({ ...json, followers: user.followers, following: user.following });
};
