import * as searchService from '../services/searchService.js';
import { successResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const search = asyncHandler(async (req, res) => {
  const result = await searchService.searchPosts(req.query.q, {
    page: parseInt(req.query.page, 10) || 1,
    limit: parseInt(req.query.limit, 10) || 20,
    category: req.query.category,
  });
  successResponse(res, result, 'Search results');
});

export const suggestions = asyncHandler(async (req, res) => {
  const result = await searchService.getSearchSuggestions(req.query.q);
  successResponse(res, result, 'Suggestions fetched');
});

export const trendingTags = asyncHandler(async (req, res) => {
  const tags = await searchService.getTrendingTags();
  successResponse(res, { tags }, 'Trending tags fetched');
});
