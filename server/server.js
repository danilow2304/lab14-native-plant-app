import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import plantRoutes from './routes/plants.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/plants', plantRoutes);

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// Central error handler: clean JSON errors for the client
app.use((err, req, res, next) => {
  console.error(err);
  const isClientError = err.name === 'ValidationError' || err.name === 'CastError';
  res.status(isClientError ? 400 : 500).json({ error: isClientError ? err.message : 'Server error' });
});

const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`)))
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
