import * as userService from '../services/userService.js';
import * as followService from '../services/followService.js';
import { successResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { getImageUrl } from '../middleware/upload.js';

export const getProfile = asyncHandler(async (req, res) => {
  const viewerId = req.user?._id?.toString() || null;
  const user = await userService.getUserProfile(req.params.username, viewerId);
  successResponse(res, { user }, 'Profile fetched');
});

export const updateProfile = asyncHandler(async (req, res) => {
  const updates = { ...req.body };
  if (req.file) {
    const field = req.body.uploadType === 'cover' ? 'coverImage' : 'avatar';
    updates[field] = getImageUrl(req.file.filename);
  }
  const user = await userService.updateUserProfile(req.user._id, updates);
  successResponse(res, { user }, 'Profile updated');
});

export const followUser = asyncHandler(async (req, res) => {
  const result = await followService.followUser(req.user._id, req.params.userId);
  successResponse(res, result, 'Followed successfully');
});

export const unfollowUser = asyncHandler(async (req, res) => {
  const result = await followService.unfollowUser(req.user._id, req.params.userId);
  successResponse(res, result, 'Unfollowed successfully');
});
