import express from 'express';
import routes from './routes.js';
import cors from 'cors';

const app = express();

app.use(cors());

app.use(express.json());

app.use(routes);

app.use((err, req, res, next) => {
  if (err.code === '23505') {
    return res.status(409).json({
      message: 'Duplicate value'
    });
  }
  return res.status(500).json({
    message: err
  });
});

export default app;