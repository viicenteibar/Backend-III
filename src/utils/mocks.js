import { faker } from '@faker-js/faker/locale/es';
import bcrypt from 'bcryptjs';

// Función para encriptar
const createHash = (password) => {
    return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
};

/**
Genera un usuario falso
 */
const generateSingleUser = () => {
    // role 'user' o 'admin'
    const role = faker.helpers.arrayElement(['user', 'admin']);
    
    // password 'coder123' encriptada
    const hashedPassword = createHash('coder123');

    return {
        // Formato de Mongo (incluimos _id)
        _id: faker.database.mongodbObjectId(),
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        email: faker.internet.email(),
        age: faker.number.int({ min: 18, max: 70 }),
        password: hashedPassword,
        role: role,
        // pets array vacío
        pets: [] 
    };
};

/**
Módulo para generar usuarios según un parámetro numérico
 */
export const generateUsers = (count = 1) => { // Default 1
    const users = [];
    for (let i = 0; i < count; i++) {
        users.push(generateSingleUser());
    }
    return users;
};

/**
Genera una mascota falsa
 */
const generateSinglePet = () => {
    return {
        _id: faker.database.mongodbObjectId(),
        name: faker.animal.dog(),
        species: faker.helpers.arrayElement(['Perro', 'Gato', 'Ave']),
        birthDate: faker.date.past()
    };
};

/**
Genera mascotas según un parámetro numérico
 */
export const generatePets = (count = 1) => { // Default 1
    const pets = [];
    for (let i = 0; i < count; i++) {
        pets.push(generateSinglePet());
    }
    return pets;
};