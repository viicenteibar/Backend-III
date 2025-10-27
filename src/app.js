import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './db/config.js';

// Importar Routers
import mocksRouter from './routes/mocks.router.js';
import dataRouter from './routes/data.router.js'; 

// Configuración inicial
dotenv.config(); // Carga las variables de .env
const app = express();
const PORT = process.env.PORT || 8080;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conectar a la DB
connectDB();

// Rutas
app.get('/', (req, res) => res.send('Backend III - Entrega 1 - OK'));

app.use('/api/mocks', mocksRouter);

/**
 * Rutas de verificación
 * (GET /api/users y GET /api/pets)
 */
app.use('/api', dataRouter);


// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});