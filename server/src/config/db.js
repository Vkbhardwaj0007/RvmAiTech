const mongoose = require('mongoose');
const { config } = require('./env');

/**
 * MongoDB Connection Helper (Hinglish guide):
 * Database URL hamesha environment variable `MONGO_URI` se aata hai.
 * Kabhi bhi username/password source code me hardcode nahi karte.
 */
async function connectDB() {
  const uri = process.env.MONGO_URI || config.mongoUri;
  if (!uri) {
    console.error('MONGO_URI environment variable missing hai! Please server/.env ya Render Environment me MONGO_URI set karein.');
    return;
  }
  mongoose.set('strictQuery', true);
  try {
    const c = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${c.connection.host}/${c.connection.name}`);
  } catch (e) {
    console.error('Mongo connection warning:', e.message);
    console.warn('Server will continue running so web frontend and available endpoints remain online.');
  }
}

module.exports = connectDB;
