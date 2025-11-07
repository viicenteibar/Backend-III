// En: src/models/pet.model.js

import mongoose from 'mongoose';

const petSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    species: { 
        type: String, 
        required: true 
    },
    age: { 
        type: Number 
    },
    
    // --- ESTA ES LA LÍNEA QUE ARREGLA LOS TESTS ---
    adopted: {
        type: Boolean,
        default: false // Importante que el default sea 'false'
    }
    // ----------------------------------------------

}, { timestamps: true });

const Pet = mongoose.model('Pet', petSchema);

export default Pet;