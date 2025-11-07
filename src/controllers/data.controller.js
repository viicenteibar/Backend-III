// En: src/controllers/data.controller.js

import User from '../models/user.model.js'; // Ajusta la ruta
import Pet from '../models/pet.model.js'; // Ajusta la ruta

/**
 * GET /api/users
 * (Usado por data.router.js para verificación)
 */
export const getUsersData = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({ status: 'success', payload: users });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', message: 'Error al obtener datos de usuarios' });
    }
};

/**
 * GET /api/pets
 * (Usado por data.router.js para verificación)
 */
export const getPetsData = async (req, res) => {
    try {
        const pets = await Pet.find();
        res.status(200).json({ status: 'success', payload: pets });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', message: 'Error al obtener datos de mascotas' });
    }
};