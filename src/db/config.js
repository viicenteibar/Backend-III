import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Base de datos conectada exitosamente');
    } catch (error) {
        console.error('Error conectando a la base de datos:', error);
        process.exit(1); // Detiene la app si no se puede conectar
    }
};