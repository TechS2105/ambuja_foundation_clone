import express from 'express';
import getRouterController from '../controller/getRouterController.js';
import postRouterController from '../controller/postRouterController.js';

const router = express.Router();

router.get('/', getRouterController.getRootRouter); // Root Router 
router.post('/footer/newsletter/form', postRouterController.postFooterNewsletterForm); // Footer Newsletter Form Router

export default router;