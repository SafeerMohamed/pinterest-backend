import Post from '../models/Post.js';

export const searchPosts = async (query, { page = 1, limit = 20, category }) => {
  const skip = (page - 1) * limit;
  const filter = {};

  if (query) {
    filter.$or = [
      { title: { $regex: query, $options: 'i' } },
      { description: { $regex: query, $options: 'i' } },
      { tags: { $regex: query, $options: 'i' } },
    ];
  }
  if (category && category !== 'all') filter.category = category;

  const [posts, total] = await Promise.all([
    Post.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate({ path: 'author', select: 'name username avatar' })
      .lean(),
    Post.countDocuments(filter),
  ]);

  return { posts, pagination: { page, limit, total, hasMore: skip + posts.length < total } };
};

export const getSearchSuggestions = async (query) => {
  if (!query || query.length < 2) return { tags: [], titles: [] };

  const [tags, posts] = await Promise.all([
    Post.aggregate([
      { $unwind: '$tags' },
      { $match: { tags: { $regex: query, $options: 'i' } } },
      { $group: { _id: '$tags', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 8 },
    ]),
    Post.find({ title: { $regex: query, $options: 'i' } })
      .select('title')
      .limit(5)
      .lean(),
  ]);

  return {
    tags: tags.map((t) => ({ tag: t._id, count: t.count })),
    titles: posts.map((p) => p.title),
  };
};

export const getTrendingTags = async (limit = 12) => {
  const tags = await Post.aggregate([
    { $unwind: '$tags' },
    { $group: { _id: '$tags', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: limit },
  ]);
  return tags.map((t) => ({ tag: t._id, count: t.count }));
};
