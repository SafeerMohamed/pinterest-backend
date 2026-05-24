import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { seedDatabase } from '../utils/seedRunner.js';

dotenv.config();

const run = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/pinsphere';
  await mongoose.connect(uri);
  console.log('Connected to MongoDB for seeding...');
  const { count } = await seedDatabase();
  console.log(`Re-seeded ${count} curated posts with working images.`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
