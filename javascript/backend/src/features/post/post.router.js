import { Router } from 'express';
import controller from './post.controller.js';
import { createPostSchema } from './post.controller.js';
import validate from '../../common/middlewares/validation.js';
import authGuard from '../../common/middlewares/authentication.js';

const router = Router();

router.get(
  '/:id',
  controller.get
);

router.get(
  '/',
  controller.getAll
);

router.post(
  '/', 
  authGuard,
  validate(createPostSchema), 
  controller.create
);

router.put(
  '/:id',
  authGuard,
  validate(createPostSchema),
  controller.update
);

router.delete(
  '/:id',
  authGuard,
  controller.remove
);

router.get(
  '/:id/comments',
  controller.getCommentsByPost
);

export default router;