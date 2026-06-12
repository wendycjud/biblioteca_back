import express from 'express';
import librosRoutes from './routes/libros.routes';

const app = express();

app.use(express.json());

app.use(librosRoutes);

export default app;