import { Router } from 'express';
import * as DataController from '../controllers/data.controller.js';

const router = Router();

// Comprobar registros
// CAMBIO AQUÍ: Debe coincidir con el nombre exportado en el controller
router.get('/users', DataController.getUsersData); 
// CAMBIO AQUÍ: Debe coincidir con el nombre exportado en el controller
router.get('/pets', DataController.getPetsData);

export default router;