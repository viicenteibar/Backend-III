import { Router } from 'express';
import { 
    getAllUsers, 
    getUserById, 
    createUser, 
    updateUser, 
    deleteUser 
} from '../controllers/users.controller.js';

const router = Router();

/**
·*·@swagger
·*·/api/users:
·*···get:
·*·····summary:·Obtener·todos·los·usuarios
·*·····tags:·[Users]
·*·····responses:
·*·······"200":
·*·········description:·Lista·de·todos·los·usuarios.
·*·········content:
·*···········application/json:
·*·············schema:
·*···············type:·array
·*···············items:
·*·················$ref:·'#/components/schemas/User'
·*·······"500":
·*·········description:·Error·interno·del·servidor.
·*/
router.get('/', getAllUsers);

/**
·*·@swagger
·*·/api/users/{uid}:
·*···get:
·*·····summary:·Obtener·un·usuario·por·su·ID
·*·····tags:·[Users]
·*·····parameters:
·*·······-·in:·path
·*·········name:·uid
·*·········required:·true
·*·········schema:
·*···········type:·string
·*·········description:·ID·del·usuario·a·buscar.
·*·····responses:
·*·······"200":
·*·········description:·Usuario·encontrado.
·*·········content:
·*···········application/json:
·*·············schema:
·*···············$ref:·'#/components/schemas/User'
·*·······"404":
·*·········description:·Usuario·no·encontrado.
·*/
router.get('/:uid', getUserById);

/**
·*·@swagger
·*·/api/users:
·*···post:
·*·····summary:·Crear·un·nuevo·usuario
·*·····tags:·[Users]
·*·····requestBody:
·*·······required:·true
·*·······content:
·*·········application/json:
·*···········schema:
·*·············$ref:·'#/components/schemas/NewUser'
·*·····responses:
·*·······"201":
·*·········description:·Usuario·creado·exitosamente.
·*·········content:
·*···········application/json:
·*·············schema:
·*···············$ref:·'#/components/schemas/User'
·*·······"400":
·*·········description:·Datos·de·entrada·inválidos.
·*/
router.post('/', createUser);

/**
·*·@swagger
·*·/api/users/{uid}:
·*···put:
·*·····summary:·Actualizar·un·usuario·por·ID
·*·····tags:·[Users]
·*·····parameters:
·*·······-·in:·path
·*·········name:·uid
·*·········required:·true
·*·········schema:
·*···········type:·string
·*·········description:·ID·del·usuario·a·actualizar.
·*·····requestBody:
·*·······required:·true
·*·······content:
·*·········application/json:
·*···········schema:
·*·············$ref:·'#/components/schemas/NewUser'
·*·····responses:
·*·······"200":
·*·········description:·Usuario·actualizado.
·*·······"404":
·*·········description:·Usuario·no·encontrado.
·*/
router.put('/:uid', updateUser);

/**
·*·@swagger
·*·/api/users/{uid}:
·*···delete:
·*·····summary:·Eliminar·un·usuario·por·ID
·*·····tags:·[Users]
·*·····parameters:
·*·······-·in:·path
·*·········name:·uid
·*·········required:·true
·*·········schema:
·*···········type:·string
·*·········description:·ID·del·usuario·a·eliminar.
·*·····responses:
·*·······"200":
·*·········description:·Usuario·eliminado.
·*·······"404":
·*·········description:·Usuario·no·encontrado.
·*/
router.delete('/:uid', deleteUser);

export default router;