import { Router } from 'express';
import fs from 'fs';
import path from 'path';

const router = Router();
const routesPath = __dirname;



// Lee todos los archivos de la carpeta routes excepto index.ts
fs.readdirSync(routesPath).forEach((file) => {
  if (
    file !== 'index.ts' &&
    file !== 'index.js' &&
    (file.endsWith('.ts') || file.endsWith('.js'))
  ) {
    const route = require(path.join(routesPath, file));
    // Si el archivo exporta un router por default
    if (route.default) {
      // Usa el nombre del archivo (sin extensión) como prefijo de ruta
      const routeName = '/' + file.replace(/\.(ts|js)$/, '');
      router.use(routeName, route.default);
    }
  }
});

export default router;