import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes/index'
import cookieParser from 'cookie-parser';


dotenv.config();

const app = express();

// Configurar CORS para permitir cookies
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json()); 
app.use(cookieParser(process.env.JWT_SECRET || 'tu_secreto_jwt_seguro'));


// Rutas base (puedes importar tus rutas aquí)
app.get('/', (_req, res) => {
  res.json({ message: 'API Clinica' });
});

app.use('/',routes)

export default app;