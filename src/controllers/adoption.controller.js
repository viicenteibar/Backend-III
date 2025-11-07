// En: src/controllers/adoption.controller.js

// Importa tus modelos (ajusta las rutas)
import Adoption from '../models/adoption.model.js';
import User from '../models/user.model.js';
import Pet from '../models/pet.model.js';

// GET /api/adoptions
export const getAllAdoptions = async (req, res) => {
    try {
        const adoptions = await Adoption.find().populate('user').populate('pet');
        res.status(200).json({ status: 'success', payload: adoptions });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// GET /api/adoptions/:aid
export const getAdoptionById = async (req, res) => {
    try {
        const { aid } = req.params;
        const adoption = await Adoption.findById(aid).populate('user').populate('pet');
        if (!adoption) {
            return res.status(404).json({ status: 'error', message: 'Adopción no encontrada' });
        }
        res.status(200).json({ status: 'success', payload: adoption });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// POST /api/adoptions
export const createAdoption = async (req, res) => {
    try {
        const { user, pet } = req.body;

        // Validaciones
        if (!user || !pet) {
            return res.status(400).json({ status: 'error', message: 'Faltan IDs de usuario o mascota' });
        }
        const userExists = await User.findById(user);
        const petExists = await Pet.findById(pet);

        if (!userExists || !petExists) {
             return res.status(404).json({ status: 'error', message: 'Usuario o mascota no encontrados' });
        }
        
        if (petExists.adopted) {
            return res.status(400).json({ status: 'error', message: 'Esta mascota ya fue adoptada' });
        }

        // Creamos la adopción
        const newAdoption = await Adoption.create({ user, pet });
        
        // Marcamos la mascota como adoptada
        petExists.adopted = true;
        await petExists.save();

        res.status(201).json({ status: 'success', payload: newAdoption });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// PUT /api/adoptions/:aid
export const updateAdoption = async (req, res) => {
    try {
        const { aid } = req.params;
        const updateData = req.body; // { user: '...', pet: '...' }

        const updatedAdoption = await Adoption.findByIdAndUpdate(aid, updateData, { new: true });
        
        if (!updatedAdoption) {
            return res.status(404).json({ status: 'error', message: 'Adopción no encontrada' });
        }
        res.status(200).json({ status: 'success', payload: updatedAdoption });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// DELETE /api/adoptions/:aid
// --- ¡AQUÍ ESTÁ LA FUNCIÓN QUE FALTABA! ---
export const deleteAdoption = async (req, res) => {
    try {
        const { aid } = req.params;
        const deletedAdoption = await Adoption.findByIdAndDelete(aid);
        
        if (!deletedAdoption) {
            return res.status(404).json({ status: 'error', message: 'Adopción no encontrada' });
        }

        // Opcional: marcar la mascota como "no adoptada" de nuevo
        await Pet.findByIdAndUpdate(deletedAdoption.pet, { adopted: false });

        res.status(200).json({ status: 'success', message: 'Adopción eliminada' });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};