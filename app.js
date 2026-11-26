import express from 'express';
import router from './routes/index.js';
import { swaggerDoc, swaggerUi } from './swagger.js';

const app = express();

app.use(express.json());
app.use('/api', router);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc))

export default app;