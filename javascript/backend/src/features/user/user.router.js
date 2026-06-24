import { Router } from 'express';
import controller from './user.controller.js';
import { loginSchema, registerSchema } from './user.controller.js';
import validate from '../../common/middlewares/validation.js';
import authGuard from '../../common/middlewares/authentication.js';
import adminGuard from '../../common/middlewares/authorization.js';

const router = Router();

router.get(
  '/me',
  authGuard,
  controller.profile
);

router.get(
  '/feed',
  authGuard,
  controller.getFeedPosts
);

router.get(
  '/:id/posts',
  controller.getPosts
);

router.get(
  '/:id',
  controller.get
);

router.get(
  '/',
  authGuard,
  adminGuard,
  controller.getAll
);

router.post(
  '/register',
  validate(registerSchema),
  controller.register
);

router.post(
  '/login',
  validate(loginSchema),
  controller.login
);

router.delete(
  '/:id',
  authGuard,
  controller.remove
);

export default router;