import { Router } from 'express';
import controller from './category.controller.js';
import { createCategorySchema } from './category.controller.js';
import validate  from '../../common/middlewares/validation.js';
import adminGuard from '../../common/middlewares/authorization.js';
import authGuard from '../../common/middlewares/authentication.js';

const router = Router();

router.get(
  '/:id', 
  authGuard, 
  adminGuard, 
  controller.get
);
router.get(
  '/', 
  // authGuard, 
  // adminGuard, 
  controller.getAll
);
router.post(
  '/',
  authGuard,
  adminGuard,
  validate(createCategorySchema),
  controller.create
);
router.put(
  '/:id',
  authGuard,
  adminGuard,
  validate(createCategorySchema),
  controller.update
)
router.delete(
  '/:id',
  authGuard,
  adminGuard,
  controller.remove
);

export default router;