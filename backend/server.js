const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const { MongoMemoryServer } = require('mongodb-memory-server');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

let mongoServer;

async function startServer() {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();

  await mongoose.connect(mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log(`MongoDB connected successfully at ${mongoUri}`);

  // Seed the database with initial data in development
  if (process.env.NODE_ENV !== 'production') {
    const seedDatabase = require('./utils/seedDatabase');
    await seedDatabase();
  }

  app.get('/', (req, res) => {
    res.send('API is running...');
  });

  // Mount product routes
  const productRoutes = require('./routes/productRoutes.js');
  app.use('/api/products', productRoutes);

  // Mount upload routes
  const uploadRoutes = require('./routes/uploadRoutes.js');
  app.use('/api/upload', uploadRoutes);

  // Make uploads folder static
  const path = require('path');
  app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

  // Basic error handling middleware
  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
  });

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer().catch(err => console.error('Failed to start server:', err));