import Post from '../models/Post.js';
import { SEED_POSTS } from '../data/seedPosts.js';
import { seedDatabase } from './seedRunner.js';

export const runSeedIfNeeded = async () => {
  const shouldSeed =
    process.env.SEED_ON_START === 'true' || process.env.NODE_ENV === 'development';
  if (!shouldSeed) return;

  const count = await Post.countDocuments({ isSeeded: true });
  // Re-seed if missing posts OR fewer than expected (e.g. after image URL fix)
  if (count < SEED_POSTS.length) {
    console.log('Running auto-seed for curated content...');
    await seedDatabase();
  }
};
