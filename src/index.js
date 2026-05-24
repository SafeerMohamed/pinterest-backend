import app from './app.js';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';
import { runSeedIfNeeded } from './utils/runSeedIfNeeded.js';

const startServer = async () => {
  await connectDB();
  await runSeedIfNeeded();
  app.listen(env.PORT, () => {
    console.log(`PinSphere API running on port ${env.PORT} [${env.NODE_ENV}]`);
  });
};

startServer();
