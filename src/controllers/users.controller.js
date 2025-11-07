// En: src/controllers/users.controller.js

import User from '../models/user.model.js'; // Ajusta la ruta a tu modelo
import bcrypt from 'bcrypt';

/**
 * GET /api/users
 * Obtiene todos los usuarios.
 */
export const getAllUsers = async (req, res) => {
    try {
        // Usamos .select('-password') para no exponer las contraseñas hasheadas
        const users = await User.find().select('-password');
        res.status(200).json({ status: 'success', payload: users });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', message: 'Error al obtener usuarios' });
    }
};

/**
 * GET /api/users/:uid
 * Obtiene un usuario por su ID.
 */
export const getUserById = async (req, res) => {
    try {
        const { uid } = req.params;
        const user = await User.findById(uid).select('-password');
        
        if (!user) {
            return res.status(404).json({ status: 'error', message: 'Usuario no encontrado' });
        }
        res.status(200).json({ status: 'success', payload: user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', message: 'Error al obtener usuario' });
    }
};

/**
 * POST /api/users
 * Crea un nuevo usuario.
 */
export const createUser = async (req, res) => {
    try {
        const { first_name, last_name, email, age, password, role } = req.body;
        
        if (!first_name || !last_name || !email || !password) {
            return res.status(400).json({ status: 'error', message: 'Faltan campos obligatorios' });
        }
        
        // Hasheamos la contraseña
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const newUser = await User.create({
            first_name,
            last_name,
            email,
            age,
            password: hashedPassword,
            role
        });
        
        // Convertimos a objeto para poder borrar el password de la respuesta
        const userResponse = newUser.toObject();
        delete userResponse.password;

        res.status(201).json({ status: 'success', payload: userResponse });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', message: 'Error al crear usuario' });
    }
};

/**
 * PUT /api/users/:uid
 * Actualiza un usuario por ID.
 */
export const updateUser = async (req, res) => {
    try {
        const { uid } = req.params;
        const updateData = req.body;

        // Si se está actualizando la contraseña, la hasheamos de nuevo
        if (updateData.password) {
            updateData.password = await bcrypt.hash(updateData.password, 10);
        }

        const updatedUser = await User.findByIdAndUpdate(uid, updateData, { new: true }).select('-password');
        
        if (!updatedUser) {
            return res.status(404).json({ status: 'error', message: 'Usuario no encontrado' });
        }
        
        res.status(200).json({ status: 'success', payload: updatedUser });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', message: 'Error al actualizar usuario' });
    }
};

/**
 * DELETE /api/users/:uid
 * Elimina un usuario por ID.
 */
export const deleteUser = async (req, res) => {
    try {
        const { uid } = req.params;
        const deletedUser = await User.findByIdAndDelete(uid);
        
        if (!deletedUser) {
            return res.status(404).json({ status: 'error', message: 'Usuario no encontrado' });
        }
        
        res.status(200).json({ status: 'success', message: 'Usuario eliminado' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', message: 'Error al eliminar usuario' });
    }
};