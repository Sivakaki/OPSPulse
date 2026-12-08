import 'dotenv/config';
import { app } from './app.js';
import { connectDB } from './config/db.config.js';

const PORT = process.env.PORT || 8000;

connectDB()
  .then(() => {
    app.on('error', (err) => {
      console.error('Server error:', err);
      throw err;
    });

    app.listen(PORT, () => {
      console.log(`Server is running at port: ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed !!!', err);
  });
