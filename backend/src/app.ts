import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes/index'
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';
import * as YAML from 'yamljs';
import path from 'path';


dotenv.config();

const app = express();

// Cargar documentación Swagger
const swaggerDocument = YAML.load(path.join(__dirname, '../swagger.yaml'));

// Configurar CORS para permitir cookies
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json()); 
app.use(cookieParser(process.env.JWT_SECRET || 'tu_secreto_jwt_seguro'));

// Configurar Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: "Clínica Management System API",
  swaggerOptions: {
    docExpansion: 'none',
    filter: true,
    showRequestDuration: true
  }
}));


// Rutas base (puedes importar tus rutas aquí)
app.get('/', (_req, res) => {
  res.json({ 
    message: 'API Clínica - Sistema de Gestión Médica',
    documentation: '/api-docs',
    version: '1.0.0',
    status: 'active'
  });
});

app.use('/',routes)

export default app;