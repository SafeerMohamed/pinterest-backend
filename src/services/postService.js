import Post from '../models/Post.js';
import Like from '../models/Like.js';
import SavedPost from '../models/SavedPost.js';
import { AppError } from '../middleware/errorHandler.js';
import { PAGINATION } from '../constants/index.js';

const populateAuthor = { path: 'author', select: 'name username avatar' };

export const enrichPostsWithInteractions = async (posts, userId) => {
  if (!userId || !posts.length) return posts;

  const postIds = posts.map((p) => p._id);
  const [likes, saves] = await Promise.all([
    Like.find({ user: userId, post: { $in: postIds } }).lean(),
    SavedPost.find({ user: userId, post: { $in: postIds } }).lean(),
  ]);

  const likedSet = new Set(likes.map((l) => l.post.toString()));
  const savedSet = new Set(saves.map((s) => s.post.toString()));

  return posts.map((p) => ({
    ...p,
    isLiked: likedSet.has(p._id.toString()),
    isSaved: savedSet.has(p._id.toString()),
  }));
};

const buildSearchQuery = (search) => {
  if (!search?.trim()) return {};
  const term = search.trim();
  return {
    $or: [
      { title: { $regex: term, $options: 'i' } },
      { description: { $regex: term, $options: 'i' } },
      { tags: { $regex: term, $options: 'i' } },
      { category: { $regex: term, $options: 'i' } },
    ],
  };
};

export const createPost = async (data, userId) => {
  const tags =
    typeof data.tags === 'string'
      ? data.tags.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean)
      : data.tags || [];

  return Post.create({
    title: data.title,
    description: data.description || '',
    image: data.image,
    imageHeight: data.imageHeight || 400,
    category: data.category || 'photography',
    tags,
    author: userId,
    isSeeded: false,
  });
};

export const getFeed = async ({
  page = 1,
  limit = PAGINATION.DEFAULT_LIMIT,
  category,
  search,
  sort = 'latest',
  userId,
}) => {
  const safeLimit = Math.min(limit, PAGINATION.MAX_LIMIT);
  const skip = (page - 1) * safeLimit;
  const query = { ...buildSearchQuery(search) };

  if (category && category !== 'all') query.category = category;

  const sortMap = {
    latest: { createdAt: -1 },
    trending: { likesCount: -1, savesCount: -1, createdAt: -1 },
    popular: { savesCount: -1, likesCount: -1 },
  };

  const [posts, total] = await Promise.all([
    Post.find(query)
      .sort(sortMap[sort] || sortMap.latest)
      .skip(skip)
      .limit(safeLimit)
      .populate(populateAuthor)
      .lean(),
    Post.countDocuments(query),
  ]);

  const enriched = await enrichPostsWithInteractions(posts, userId);

  return {
    posts: enriched,
    pagination: {
      page,
      limit: safeLimit,
      total,
      pages: Math.ceil(total / safeLimit),
      hasMore: skip + posts.length < total,
    },
  };
};

export const getPostById = async (postId, userId) => {
  const post = await Post.findById(postId).populate(populateAuthor).lean();
  if (!post) throw new AppError('Post not found', 404);

  const [enriched] = await enrichPostsWithInteractions([post], userId);
  return enriched;
};

export const updatePost = async (postId, userId, updates) => {
  const post = await Post.findById(postId);
  if (!post) throw new AppError('Post not found', 404);
  if (post.isSeeded) throw new AppError('Cannot edit curated posts', 403);
  if (post.author.toString() !== userId.toString()) {
    throw new AppError('Not authorized to update this post', 403);
  }

  Object.assign(post, updates);
  if (updates.tags && typeof updates.tags === 'string') {
    post.tags = updates.tags.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
  }
  await post.save();
  return post.populate(populateAuthor);
};

export const deletePost = async (postId, userId) => {
  const post = await Post.findById(postId);
  if (!post) throw new AppError('Post not found', 404);
  if (post.isSeeded) throw new AppError('Cannot delete curated posts', 403);
  if (post.author.toString() !== userId.toString()) {
    throw new AppError('Not authorized to delete this post', 403);
  }
  await post.deleteOne();
  return true;
};

export const getUserPosts = async (userId, { page = 1, limit = 20 }) => {
  const skip = (page - 1) * limit;
  const [posts, total] = await Promise.all([
    Post.find({ author: userId, isSeeded: false })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate(populateAuthor)
      .lean(),
    Post.countDocuments({ author: userId, isSeeded: false }),
  ]);
  return { posts, pagination: { page, limit, total, hasMore: skip + posts.length < total } };
};

export const getRelatedPosts = async (postId, category, limit = 6) => {
  return Post.find({ _id: { $ne: postId }, category })
    .sort({ likesCount: -1, createdAt: -1 })
    .limit(limit)
    .populate(populateAuthor)
    .lean();
};
