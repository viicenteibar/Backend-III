// En: src/models/adoption.model.js

import mongoose from 'mongoose';

const adoptionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Referencia al modelo de Usuario
        required: true
    },
    pet: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Pet', // Referencia al modelo de Mascota
        required: true
    }
}, { timestamps: true }); // Agrega createdAt y updatedAt

// (Opcional) Asegurarse de que una mascota solo se adopte una vez
// adoptionSchema.index({ pet: 1 }, { unique: true });

const Adoption = mongoose.model('Adoption', adoptionSchema);

export default Adoption;