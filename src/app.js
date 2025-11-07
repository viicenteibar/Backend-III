import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './db/config.js';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUiExpress from 'swagger-ui-express';
import { fileURLToPath } from 'url';
import path from 'path';

// Importar Routers
import mocksRouter from './routes/mocks.router.js';
import dataRouter from './routes/data.router.js';
import usersRouter from './routes/users.router.js';
import adoptionsRouter from './routes/adoption.router.js';

// Configuración inicial
dotenv.config();
const app = express();
const PORT = process.env.PORT || 8080;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conectar a la DB
connectDB();

// --- Configuración de Swagger (CON ESQUEMAS CENTRALIZADOS) ---
const swaggerOptions = {
    definition: {
        openapi: '3.0.1',
        info: {
            title: 'Documentación API - Backend III',
            version: '1.0.0',
            description: 'Documentación de los endpoints del proyecto.',
        },
        // --- ESQUEMAS CENTRALIZADOS ---
        components: {
            schemas: {
                User: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', description: 'ID de Mongo' },
                        first_name: { type: 'string' },
                        last_name: { type: 'string' },
                        email: { type: 'string' },
                        age: { type: 'number' },
                        role: { type: 'string', enum: ['user', 'admin', 'premium'] }
                    },
                    required: ['first_name', 'last_name', 'email']
                },
                NewUser: {
                    type: 'object',
                    properties: {
                        first_name: { type: 'string' },
                        last_name: { type: 'string' },
                        email: { type: 'string' },
                        age: { type: 'number' },
                        password: { type: 'string', format: 'password' }
                    },
                    required: ['first_name', 'last_name', 'email', 'password']
                },
                Pet: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', description: 'ID de Mongo' },
                        name: { type: 'string' },
                        species: { type: 'string' },
                        adopted: { type: 'boolean' }
                    }
                },
                Adoption: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string' },
                        user: { $ref: '#/components/schemas/User' },
                        pet: { $ref: '#/components/schemas/Pet' }
                    },
                    required: ['user', 'pet']
                },
                NewAdoption: {
                    type: 'object',
                    properties: {
                        user: { type: 'string', description: 'ID del usuario' },
                        pet: { type: 'string', description: 'ID de la mascota' }
                    },
                    required: ['user', 'pet']
                }
            }
        }
        // --------------------------------------------------
    },
    

    apis: [
        `${__dirname}/routes/users.router.js`,
        `${__dirname}/routes/adoption.router.js`
    ],
};
const specs = swaggerJSDoc(swaggerOptions);

// --- Rutas ---
app.get('/', (req, res) => res.send('Backend III - Entrega Final - OK'));
app.use('/api/users', usersRouter);
app.use('/api/adoptions', adoptionsRouter);
app.use('/api/mocks', mocksRouter);
app.use('/api', dataRouter);

// Ruta para la documentación de Swagger
app.use('/api/docs', swaggerUiExpress.serve, swaggerUiExpress.setup(specs));


// --- Iniciar el servidor ---
app.listen(PORT, () => {
    console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
    console.log(`📘 Documentación en http://localhost:${PORT}/api/docs`);
});