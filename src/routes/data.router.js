import { Router } from 'express';
import * as DataController from '../controllers/data.controller.js';

const router = Router();

// Comprobar registros
router.get('/users', DataController.getUsers);
router.get('/pets', DataController.getPets);

export default router;