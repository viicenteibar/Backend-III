import UserModel from '../models/user.model.js'; 
import PetModel from '../models/pet.model.js';

// Servicio GET para verificar usuarios insertados
export const getUsers = async (req, res) => {
    try {
        const users = await UserModel.find();
        res.status(200).send({ status: 'success', payload: users });
    } catch (error) {
        res.status(500).send({ status: 'error', message: error.message });
    }
};

// Servicio GET para verificar mascotas insertadas
export const getPets = async (req, res) => {
    try {
        const pets = await PetModel.find();
        res.status(200).send({ status: 'success', payload: pets });
    } catch (error) {
        res.status(500).send({ status: 'error', message: error.message });
    }
};