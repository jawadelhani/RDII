// backend/src/server.ts
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import router from './routes/routes.js';

const app = express();


// Autorise toutes les origines (développement uniquement)
dotenv.config();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', router);
// app.use('/api/pdf', pdfRouter);


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
