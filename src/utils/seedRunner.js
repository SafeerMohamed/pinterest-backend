import User from '../models/User.js';
import Post from '../models/Post.js';
import { SEED_POSTS } from '../data/seedPosts.js';
import { SYSTEM_USER } from '../constants/index.js';

export const seedDatabase = async () => {
  let curator = await User.findOne({ username: SYSTEM_USER.username });
  if (!curator) {
    curator = await User.create({
      name: SYSTEM_USER.name,
      username: SYSTEM_USER.username,
      email: SYSTEM_USER.email,
      password: SYSTEM_USER.password,
      bio: 'Official PinSphere curator — bringing you the best visual inspiration.',
    });
  }

  // Always replace seeded posts so broken image URLs are removed
  await Post.deleteMany({ isSeeded: true });

  const posts = SEED_POSTS.map((p) => ({
    ...p,
    author: curator._id,
    isSeeded: true,
    likesCount: Math.floor(Math.random() * 120) + 5,
    savesCount: Math.floor(Math.random() * 80) + 3,
    commentsCount: Math.floor(Math.random() * 20),
  }));

  await Post.insertMany(posts);
  return { count: posts.length, curatorId: curator._id };
};
