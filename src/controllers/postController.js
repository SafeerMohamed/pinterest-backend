import * as postService from '../services/postService.js';
import { successResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { getImageUrl } from '../middleware/upload.js';

export const createPost = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Image is required' });
  }
  const post = await postService.createPost(
    {
      ...req.body,
      image: getImageUrl(req.file.filename),
      imageHeight: parseInt(req.body.imageHeight, 10) || 400,
    },
    req.user._id
  );
  const populated = await post.populate({ path: 'author', select: 'name username avatar' });
  successResponse(res, { post: populated }, 'Post created', 201);
});

export const getFeed = asyncHandler(async (req, res) => {
  const result = await postService.getFeed({
    page: parseInt(req.query.page, 10) || 1,
    limit: parseInt(req.query.limit, 10) || 20,
    category: req.query.category,
    search: req.query.search,
    sort: req.query.sort,
    userId: req.user?._id,
  });
  successResponse(res, result, 'Feed fetched');
});

export const getPost = asyncHandler(async (req, res) => {
  const post = await postService.getPostById(req.params.id, req.user?._id);
  const related = await postService.getRelatedPosts(req.params.id, post.category);
  successResponse(res, { post, related }, 'Post fetched');
});

export const updatePost = asyncHandler(async (req, res) => {
  const post = await postService.updatePost(req.params.id, req.user._id, req.body);
  successResponse(res, { post }, 'Post updated');
});

export const deletePost = asyncHandler(async (req, res) => {
  await postService.deletePost(req.params.id, req.user._id);
  successResponse(res, null, 'Post deleted');
});

export const getUserPosts = asyncHandler(async (req, res) => {
  const result = await postService.getUserPosts(req.params.userId, {
    page: parseInt(req.query.page, 10) || 1,
    limit: parseInt(req.query.limit, 10) || 20,
  });
  successResponse(res, result, 'User posts fetched');
});
