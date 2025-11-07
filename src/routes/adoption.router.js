import { Router } from 'express';
import {
    getAllAdoptions, getAdoptionById, createAdoption, updateAdoption, deleteAdoption
} from '../controllers/adoption.controller.js';
const router = Router();

/**
·*·@swagger
·*·/api/adoptions:
·*···get:
·*·····summary:·Obtener·todas·las·adopciones
·*·····tags:·[Adoptions]
·*·····responses:
·*·······"200":
·*·········description:·Lista·de·todas·las·adopciones.
·*·········content:
·*···········application/json:
·*·············schema:
·*···············type:·array
·*···············items:
·*·················$ref:·'#/components/schemas/Adoption'
·*/
router.get('/', getAllAdoptions);

/**
·*·@swagger
·*·/api/adoptions/{aid}:
·*···get:
·*·····summary:·Obtener·una·adopción·por·ID
·*·····tags:·[Adoptions]
·*·····parameters:
·*·······-·in:·path
·*·········name:·aid
·*·········required:·true
·*·········schema:
·*···········type:·string
·*·········description:·ID·de·la·adopción.
·*·····responses:
·*·······"200":
·*·········description:·Adopción·encontrada.
·*·······"404":
·*·········description:·Adopción·no·encontrada.
·*/
router.get('/:aid', getAdoptionById);

/**
·*·@swagger
·*·/api/adoptions:
·*···post:
·*·····summary:·Crear·una·nueva·adopción
·*·····tags:·[Adoptions]
·*·····requestBody:
·*·······required:·true
·*·······content:
·*·········application/json:
·*···········schema:
·*·············$ref:·'#/components/schemas/NewAdoption'
·*·····responses:
·*·······"201":
·*·········description:·Adopción·creada.
·*·······"400":
·*·········description:·Datos·inválidos.
·*·······"404":
·*·········description:·Usuario·o·mascota·no·encontrados.
·*/
router.post('/', createAdoption);

/**
·*·@swagger
·*·/api/adoptions/{aid}:
·*···put:
·*·····summary:·Actualizar·una·adopción
·*·····tags:·[Adoptions]
·*·····parameters:
·*·······-·in:·path
·*·········name:·aid
·*·········required:·true
·*·········schema:
·*···········type:·string
·*·········description:·ID·de·la·adopción·a·actualizar.
·*·····requestBody:
·*·······required:·true
·*·······content:
·*·········application/json:
·*···········schema:
·*·············$ref:·'#/components/schemas/NewAdoption'
·*·····responses:
·*·······"200":
·*·········description:·Adopción·actualizada.
·*·······"404":
·*·········description:·Adopción·no·encontrada.
·*/
router.put('/:aid', updateAdoption);

/**
·*·@swagger
·*·/api/adoptions/{aid}:
·*···delete:
·*·····summary:·Eliminar·una·adopción
·*·····tags:·[Adoptions]
·*·····parameters:
·*·······-·in:·path
·*·········name:·aid
·*·········required:·true
·*·········schema:
·*···········type:·string
·*·········description:·ID·de·la·adopción·a·eliminar.
·*·····responses:
·*·······"200":
·*·········description:·Adopción·eliminada.
·*·······"404":
·*·········description:·Adopción·no·encontrada.
·*/
router.delete('/:aid', deleteAdoption);

export default router;