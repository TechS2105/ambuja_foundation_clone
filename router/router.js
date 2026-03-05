import express from 'express';
import getRouterController from '../controller/getRouterController.js';

const router = express.Router();

router.get('/', getRouterController.getRootRouter); // Root Router 

export default router;