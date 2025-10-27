import { generateUsers, generatePets } from '../utils/mocks.js';
import UserModel from '../models/user.model.js'; 
import PetModel from '../models/pet.model.js';

/**
 * Tarea 4: Endpoint GET /mockingusers
 * Genera 50 usuarios falsos y los devuelve.
 */
export const getMockingUsers = (req, res) => {
    try {
        const users = generateUsers(50);
        res.status(200).send({ 
            status: 'success', 
            message: '50 mock users generated',
            payload: users 
        });
    } catch (error) {
        res.status(500).send({ status: 'error', message: error.message });
    }
};

/**
 * Tarea 5: Endpoint POST /generateData
 * Genera e inserta datos en la DB según los parámetros.
 */
export const generateAndInsertData = async (req, res) => {
    
    const { users: userCount = 1, pets: petCount = 1 } = req.query;

    try {
        // 1. Generar los datos falsos
        const mockUsers = generateUsers(Number(userCount));
        const mockPets = generatePets(Number(petCount));

        // 2. Insertar en la base de datos
        const usersResult = await UserModel.insertMany(mockUsers);
        const petsResult = await PetModel.insertMany(mockPets);

        res.status(201).send({
            status: 'success',
            message: 'Data generated and inserted successfully',
            payload: {
                usersInserted: usersResult.length,
                petsInserted: petsResult.length
            }
        });

    } catch (error) {
        console.error('Error inserting mock data:', error);
        res.status(500).send({ 
            status: 'error', 
            message: 'Failed to insert mock data', 
            error: error.message 
        });
    }
};