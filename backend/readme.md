# Backend Clínica

Este es el backend para el sistema de gestión de una clínica, desarrollado con Node.js, Express y TypeScript.

## Pasos para ejecutar el proyecto

### 📄 1. Crear el archivo `.env`

Crea un archivo llamado `.env` en la **raíz del proyecto**. Este archivo contiene la configuración necesaria para conectarte a tu base de datos y definir otros parámetros del servidor.

#### 🛠️ Ejemplo de contenido:

```env
PORT=4000
DB_HOST=hostt
DB_PORT=39103
DB_USER=root
DB_PASSWORD=pass?
DB_NAME=ClinicaSM
JWT_SECRET=clave_super_secreta_para_firmar_jwt
JWT_EXPIRATION=24h
NODE_ENV=development
```

2. **Instala las dependencias**  
**Ejecuta en terminal:**
```bash
npm install
```
3. **Inicia la API en modo desarrollo**  
Ejecuta:
```bash
npm run dev
```
La API estará disponible en el puerto que definas en tu `.env` (por defecto, 3000).

---
