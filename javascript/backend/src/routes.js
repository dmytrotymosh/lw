import { Router } from 'express';

import categoryRouter from './features/category/category.router.js';
import postRouter from './features/post/post.router.js';
import userRouter from './features/user/user.router.js';
import commentRouter from './features/comment/comment.router.js';

const router = Router();

router.use('/category', categoryRouter);
router.use('/post', postRouter);
router.use('/user', userRouter);
router.use('/comment', commentRouter);
router.get('/', (req, res) => res.send('Hello, world!'));

export default router;