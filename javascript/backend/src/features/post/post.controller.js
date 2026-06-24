import service from './post.service.js'; 
import { z } from 'zod';

export const createPostSchema = z.object({
  title: z
    .string({
      required_error: 'Title is required',
      invalid_type_error: 'Title must be a string'
    })
    .trim()
    .min(3, 'Title must contain at least 3 characters')
    .max(200, 'Title must contain at most 200 characters'),
  content: z
    .string({
      required_error: 'Content is required',
      invalid_type_error: 'Content must be a string'
    })
    .trim()
    .min(1, 'Content cannot be empty')
    .max(50000, 'Content is too large'),
  categoryId: z
    .uuid('Category id must be a valid UUID'),
});

const get = async (req, res) => {
  const id = req.params.id;
  const data = await service.getById(id);
  if (!data) {
    res.code(404).send();
  }
  res.json(data);
} 

const getAll = async (req, res) => {
  const data = await service.getAll();
  console.log(data);
  res.json(data);
}

const getCommentsByPost = async (req, res) => {
  const id = req.params.id;
  const data = await service.getCommentsByPost(id);
  res.json(data);
}

const create = async (req, res) => {
  const data = req.validatedBody;
  const id = await service.create({
    ...data,
    authorId: req.user.id,
  });
  res.status(201).json({
    id: id,
  });
}

const update = async (req, res) => {
  const data = req.validatedBody;
  const id = req.params.id;
  service.update({
    ...data,
    id: id,
  });
  res.send();
}

const remove = (req, res) => {
  const id = req.params.id;
  service.remove(id);
  res.status(204).send();
}

export default {
  get,
  getAll,
  create,
  update,
  remove,
  getCommentsByPost,
}