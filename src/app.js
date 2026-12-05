import express from 'express';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import cors from 'cors';
import 'dotenv/config';

import AppError from './utils/AppError.js';
import { errorHandler } from './middleware/errorHandler.js';
import Routes from './routes/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';
const swaggerDocument = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'swagger.json'), 'utf8')
);

app.use(express.json({limit: '500mb'}));
app.use(cors());

app.use(Routes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.all(/(.*)/, (req, res, next) => {
  next(new AppError(`Tidak dapat menemukan ${req.originalUrl}`, 404));
});

app.use(errorHandler);

app.listen(PORT, HOST, () => {
  console.log(`Server is running on http://${HOST}:${PORT}`);
});
