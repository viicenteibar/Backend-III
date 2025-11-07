import { Router } from 'express';
import * as DataController from '../controllers/data.controller.js';

const router = Router();

// Comprobar registros
router.get('/users', DataController.getUsersData); 
router.get('/pets', DataController.getPetsData);

export default router;