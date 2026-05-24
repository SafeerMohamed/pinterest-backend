import Like from '../models/Like.js';
import SavedPost from '../models/SavedPost.js';
import Comment from '../models/Comment.js';
import Post from '../models/Post.js';
import { AppError } from '../middleware/errorHandler.js';

export const toggleLike = async (userId, postId) => {
  const post = await Post.findById(postId);
  if (!post) throw new AppError('Post not found', 404);

  const existing = await Like.findOne({ user: userId, post: postId });
  if (existing) {
    await existing.deleteOne();
    post.likesCount = Math.max(0, post.likesCount - 1);
    await post.save();
    return { liked: false, likesCount: post.likesCount };
  }

  await Like.create({ user: userId, post: postId });
  post.likesCount += 1;
  await post.save();
  return { liked: true, likesCount: post.likesCount };
};

export const toggleSave = async (userId, postId) => {
  const post = await Post.findById(postId);
  if (!post) throw new AppError('Post not found', 404);

  const existing = await SavedPost.findOne({ user: userId, post: postId });
  if (existing) {
    await existing.deleteOne();
    post.savesCount = Math.max(0, post.savesCount - 1);
    await post.save();
    return { saved: false, savesCount: post.savesCount };
  }

  await SavedPost.create({ user: userId, post: postId });
  post.savesCount += 1;
  await post.save();
  return { saved: true, savesCount: post.savesCount };
};

export const getSavedPosts = async (userId, { page = 1, limit = 20 }) => {
  const skip = (page - 1) * limit;
  const saved = await SavedPost.find({ user: userId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate({
      path: 'post',
      populate: { path: 'author', select: 'name username avatar' },
    })
    .lean();

  const posts = saved.map((s) => ({ ...s.post, isSaved: true }));
  const total = await SavedPost.countDocuments({ user: userId });
  return { posts, pagination: { page, limit, total, hasMore: skip + saved.length < total } };
};

export const addComment = async (userId, postId, text) => {
  const post = await Post.findById(postId);
  if (!post) throw new AppError('Post not found', 404);

  const comment = await Comment.create({ author: userId, post: postId, text });
  post.commentsCount += 1;
  await post.save();
  return comment.populate({ path: 'author', select: 'name username avatar' });
};

export const getComments = async (postId, { page = 1, limit = 20 }) => {
  const skip = (page - 1) * limit;
  const [comments, total] = await Promise.all([
    Comment.find({ post: postId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate({ path: 'author', select: 'name username avatar' })
      .lean(),
    Comment.countDocuments({ post: postId }),
  ]);
  return { comments, pagination: { page, limit, total, hasMore: skip + comments.length < total } };
};

export const deleteComment = async (commentId, userId) => {
  const comment = await Comment.findById(commentId);
  if (!comment) throw new AppError('Comment not found', 404);
  if (comment.author.toString() !== userId.toString()) {
    throw new AppError('Not authorized', 403);
  }
  await Post.findByIdAndUpdate(comment.post, { $inc: { commentsCount: -1 } });
  await comment.deleteOne();
  return true;
};
