import mongoose from 'mongoose';
import User from '../models/User.js';
import { AppError } from '../middleware/errorHandler.js';

const toObjectId = (id) => {
  const str = String(id || '').trim();
  if (!mongoose.Types.ObjectId.isValid(str)) {
    throw new AppError('Invalid user ID', 400);
  }
  return new mongoose.Types.ObjectId(str);
};

const idEquals = (a, b) => String(a) === String(b);

const getCounts = (user) => ({
  followersCount: user.followers?.length || 0,
  followingCount: user.following?.length || 0,
});

export const followUser = async (currentUserId, targetUserId) => {
  const currentId = toObjectId(currentUserId);
  const targetId = toObjectId(targetUserId);

  if (idEquals(currentId, targetId)) {
    throw new AppError('You cannot follow yourself', 400);
  }

  const [targetUser, currentUser] = await Promise.all([
    User.findById(targetId),
    User.findById(currentId),
  ]);

  if (!targetUser || !currentUser) throw new AppError('User not found', 404);

  const alreadyFollowing = (currentUser.following || []).some((id) =>
    idEquals(id, targetId)
  );

  if (alreadyFollowing) {
    throw new AppError('Already following this user', 400);
  }

  await Promise.all([
    User.updateOne({ _id: currentId }, { $addToSet: { following: targetId } }),
    User.updateOne({ _id: targetId }, { $addToSet: { followers: currentId } }),
  ]);

  const [updatedTarget, updatedCurrent] = await Promise.all([
    User.findById(targetId).select('followers following'),
    User.findById(currentId).select('followers following'),
  ]);

  return {
    isFollowing: true,
    user: {
      _id: updatedTarget._id.toString(),
      ...getCounts(updatedTarget),
    },
    currentUser: {
      followingCount: updatedCurrent.following.length,
      followersCount: updatedCurrent.followers.length,
    },
  };
};

export const unfollowUser = async (currentUserId, targetUserId) => {
  const currentId = toObjectId(currentUserId);
  const targetId = toObjectId(targetUserId);

  if (idEquals(currentId, targetId)) {
    throw new AppError('Invalid unfollow request', 400);
  }

  const [targetUser, currentUser] = await Promise.all([
    User.findById(targetId),
    User.findById(currentId),
  ]);

  if (!targetUser || !currentUser) throw new AppError('User not found', 404);

  const isFollowing = (currentUser.following || []).some((id) => idEquals(id, targetId));
  if (!isFollowing) {
    throw new AppError('You are not following this user', 400);
  }

  await Promise.all([
    User.updateOne({ _id: currentId }, { $pull: { following: targetId } }),
    User.updateOne({ _id: targetId }, { $pull: { followers: currentId } }),
  ]);

  const [updatedTarget, updatedCurrent] = await Promise.all([
    User.findById(targetId).select('followers following'),
    User.findById(currentId).select('followers following'),
  ]);

  return {
    isFollowing: false,
    user: {
      _id: updatedTarget._id.toString(),
      ...getCounts(updatedTarget),
    },
    currentUser: {
      followingCount: updatedCurrent.following.length,
      followersCount: updatedCurrent.followers.length,
    },
  };
};
