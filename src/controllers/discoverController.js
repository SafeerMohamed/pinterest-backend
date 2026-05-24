import * as discoverService from '../services/discoverService.js';
import { successResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await discoverService.getCategoryGrid();
  successResponse(res, { categories }, 'Categories fetched');
});

export const getTrending = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 12;
  const posts = await discoverService.getTrendingPosts({
    limit,
    userId: req.user?._id,
  });
  successResponse(res, { posts }, 'Trending posts fetched');
});

export const getLatest = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 12;
  const posts = await discoverService.getLatestPosts({
    limit,
    userId: req.user?._id,
  });
  successResponse(res, { posts }, 'Latest posts fetched');
});

export const getRecommended = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 12;
  const posts = await discoverService.getRecommendedPosts(req.query.category, {
    limit,
    userId: req.user?._id,
  });
  successResponse(res, { posts }, 'Recommended posts fetched');
});
