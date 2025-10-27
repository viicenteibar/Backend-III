import { Router } from 'express';
import * as MocksController from '../controllers/mocks.controller.js';

const router = Router();

router.get('/mockingpets', (req, res) => {
    res.send({ status: 'success', payload: 'Respuesta de Mocking Pets' });
});


/**
Endpoint GET /mockingusers
 */
router.get('/mockingusers', MocksController.getMockingUsers);


/**
Endpoint POST /generateData
 */
router.post('/generateData', MocksController.generateAndInsertData);


export default router;