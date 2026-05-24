import * as interactionService from '../services/interactionService.js';
import { successResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const toggleLike = asyncHandler(async (req, res) => {
  const result = await interactionService.toggleLike(req.user._id, req.params.postId);
  successResponse(res, result, result.liked ? 'Post liked' : 'Post unliked');
});

export const toggleSave = asyncHandler(async (req, res) => {
  const result = await interactionService.toggleSave(req.user._id, req.params.postId);
  successResponse(res, result, result.saved ? 'Post saved' : 'Post unsaved');
});

export const getSavedPosts = asyncHandler(async (req, res) => {
  const result = await interactionService.getSavedPosts(req.user._id, {
    page: parseInt(req.query.page, 10) || 1,
    limit: parseInt(req.query.limit, 10) || 20,
  });
  successResponse(res, result, 'Saved posts fetched');
});

export const addComment = asyncHandler(async (req, res) => {
  const comment = await interactionService.addComment(req.user._id, req.params.postId, req.body.text);
  successResponse(res, { comment }, 'Comment added', 201);
});

export const getComments = asyncHandler(async (req, res) => {
  const result = await interactionService.getComments(req.params.postId, {
    page: parseInt(req.query.page, 10) || 1,
    limit: parseInt(req.query.limit, 10) || 20,
  });
  successResponse(res, result, 'Comments fetched');
});

export const deleteComment = asyncHandler(async (req, res) => {
  await interactionService.deleteComment(req.params.id, req.user._id);
  successResponse(res, null, 'Comment deleted');
});
