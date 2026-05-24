import Post from '../models/Post.js';
import { CATEGORY_META, POST_CATEGORIES } from '../constants/index.js';
import { enrichPostsWithInteractions } from './postService.js';

export const getCategoryGrid = async () => {
  const aggregation = await Post.aggregate([
    {
      $group: {
        _id: '$category',
        count: { $sum: 1 },
        coverImage: { $first: '$image' },
        sampleTitle: { $first: '$title' },
      },
    },
    { $sort: { count: -1 } },
  ]);

  const map = Object.fromEntries(aggregation.map((a) => [a._id, a]));

  return POST_CATEGORIES.map((id) => {
    const meta = CATEGORY_META[id] || { label: id, color: '#e11d48' };
    const stats = map[id];
    return {
      id,
      label: meta.label,
      color: meta.color,
      count: stats?.count || 0,
      coverImage: stats?.coverImage || null,
      sampleTitle: stats?.sampleTitle || meta.label,
    };
  });
};

export const getTrendingPosts = async ({ limit = 12, userId } = {}) => {
  const posts = await Post.find()
    .sort({ likesCount: -1, savesCount: -1, createdAt: -1 })
    .limit(limit)
    .populate({ path: 'author', select: 'name username avatar' })
    .lean();

  return enrichPostsWithInteractions(posts, userId);
};

export const getLatestPosts = async ({ limit = 12, userId } = {}) => {
  const posts = await Post.find()
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate({ path: 'author', select: 'name username avatar' })
    .lean();

  return enrichPostsWithInteractions(posts, userId);
};

export const getRecommendedPosts = async (category, { limit = 12, userId } = {}) => {
  const query = category && category !== 'all' ? { category } : {};
  const posts = await Post.find(query)
    .sort({ likesCount: -1, createdAt: -1 })
    .limit(limit)
    .populate({ path: 'author', select: 'name username avatar' })
    .lean();

  return enrichPostsWithInteractions(posts, userId);
};
