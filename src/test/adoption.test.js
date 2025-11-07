// En: src/test/adoption.test.js

import { expect } from 'chai';
import supertest from 'supertest';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// --- IMPORTAR MODELOS Y CONEXIÓN A DB ---
// (Asegúrate de que estas rutas sean correctas)
import { connectDB } from '../db/config.js'; 
import User from '../models/user.model.js';
import Pet from '../models/pet.model.js';
import Adoption from '../models/adoption.model.js';

// --- Configuración ---
dotenv.config(); // Cargar variables .env para la conexión a DB
const BASE_URL = 'http://localhost:8080'; // Tu servidor
const requester = supertest(BASE_URL); 

describe('Tests Funcionales - Router de Adopción', () => {

    let createdAdoptionId;
    let mockUserId, mockPetId, mockPetId2; // IDs de prueba que crearemos

    // --- HOOK: ANTES DE TODOS LOS TESTS ---
    before(async function() {
        // Damos más tiempo al 'before' por si la conexión tarda
        this.timeout(10000); 

        // 1. Conectar a la DB de prueba
        await connectDB(); 

        // 2. Limpiar la base de datos
        await User.deleteMany({});
        await Pet.deleteMany({});
        await Adoption.deleteMany({});

        // 3. Crear datos de prueba (Mocks)
        const testUser = await User.create({
            first_name: 'Test',
            last_name: 'User',
            email: 'test.user@example.com',
            password: 'hashedpassword123' // No importa para este test
        });
        mockUserId = testUser._id.toString();

        const testPet1 = await Pet.create({
            name: 'Test Pet 1',
            species: 'Dog',
            age: 2
        });
        mockPetId = testPet1._id.toString();

        const testPet2 = await Pet.create({
            name: 'Test Pet 2',
            species: 'Cat',
            age: 1
        });
        mockPetId2 = testPet2._id.toString();
    });

    // --- HOOK: DESPUÉS DE TODOS LOS TESTS ---
    after(async () => {
        // Desconectar de la base de datos
        await mongoose.disconnect();
    });


    // --- Test 1: POST /api/adoptions ---
    describe('POST /api/adoptions', () => {
        
        it('debería crear una nueva adopción (Caso de Éxito)', async () => {
            const mockAdoption = {
                user: mockUserId,
                pet: mockPetId // Usamos los IDs creados en el hook 'before'
            };

            const { statusCode, body } = await requester.post('/api/adoptions').send(mockAdoption);

            expect(statusCode).to.be.oneOf([200, 201]);
            expect(body.status).to.equal('success');
            expect(body.payload).to.have.property('_id');
            expect(body.payload.user).to.equal(mockUserId);
            
            createdAdoptionId = body.payload._id; // Guardamos el ID
        });

        it('debería fallar al crear una adopción sin user (Caso de Error)', async () => {
            const { statusCode, body } = await requester.post('/api/adoptions').send({ pet: mockPetId });
            expect(statusCode).to.be.at.least(400);
            expect(body.status).to.equal('error');
        });

        it('debería fallar al intentar adoptar una mascota ya adoptada', async () => {
            // (El 'mockPetId' ya fue adoptado en el test anterior)
             const { statusCode, body } = await requester.post('/api/adoptions').send({ 
                user: mockUserId,
                pet: mockPetId 
            });
            expect(statusCode).to.be.oneOf([400, 500]); // 400 (Bad Request)
            expect(body.status).to.equal('error');
        });
    });

    // --- Test 2: GET /api/adoptions ---
    describe('GET /api/adoptions', () => {
        it('debería obtener todas las adopciones (array)', async () => {
            const { statusCode, body } = await requester.get('/api/adoptions');
            expect(statusCode).to.equal(200);
            expect(body.status).to.equal('success');
            expect(body.payload).to.be.an('array');
            expect(body.payload.length).to.equal(1); // Solo creamos 1
        });
    });

    // --- Test 3: GET /api/adoptions/:aid ---
    describe('GET /api/adoptions/:aid', () => {
        it('debería obtener una adopción por ID (Caso de Éxito)', async () => {
            expect(createdAdoptionId, 'Se necesita un ID del test POST').to.exist;
            
            const { statusCode, body } = await requester.get(`/api/adoptions/${createdAdoptionId}`);
            expect(statusCode).to.equal(200);
            expect(body.status).to.equal('success');
            expect(body.payload._id).to.equal(createdAdoptionId);
        });
    });
    
    // --- Test 4: PUT /api/adoptions/:aid ---
    describe('PUT /api/adoptions/:aid', () => {
        it('debería actualizar una adopción por ID (Caso de Éxito)', async () => {
            expect(createdAdoptionId, 'Se necesita un ID del test POST').to.exist;
            
            const updateData = { pet: mockPetId2 }; // Cambiamos a la mascota 2
            const { statusCode, body } = await requester.put(`/api/adoptions/${createdAdoptionId}`).send(updateData);
            
            expect(statusCode).to.equal(200);
            expect(body.status).to.equal('success');
            expect(body.payload.pet).to.equal(mockPetId2); // Verificamos el cambio
        });
    });

    // --- Test 5: DELETE /api/adoptions/:aid ---
    describe('DELETE /api/adoptions/:aid', () => {
        it('debería eliminar una adopción por ID (Caso de Éxito)', async () => {
            expect(createdAdoptionId, 'Se necesita un ID del test POST').to.exist;

            const { statusCode, body } = await requester.delete(`/api/adoptions/${createdAdoptionId}`);
            expect(statusCode).to.equal(200);
            expect(body.status).to.equal('success');
        });

        it('debería fallar al eliminar una adopción que no existe (Caso de Error)', async () => {
            // Usamos el ID que ya borramos
            const { statusCode, body } = await requester.delete(`/api/adoptions/${createdAdoptionId}`);
            expect(statusCode).to.be.oneOf([404, 500]);
            expect(body.status).to.equal('error');
        });
    });
});