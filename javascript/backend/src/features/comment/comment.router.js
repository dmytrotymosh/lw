import { Router } from 'express';
import controller from './comment.controller.js';
import { createCommentSchema } from './comment.controller.js';
import validate from '../../common/middlewares/validation.js';

const router = Router();

router.get('/:id', controller.get);
router.get('/', controller.getAll);
router.post('/', validate(createCommentSchema), controller.create);
router.delete('/', controller.remove);

export default router;