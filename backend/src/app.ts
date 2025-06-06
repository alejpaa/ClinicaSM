import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes/index'

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); 

// Rutas base (puedes importar tus rutas aquí)
app.get('/', (_req, res) => {
  res.json({ message: 'API Clínica funcionando' });
});

app.use('/',routes)

export default app;