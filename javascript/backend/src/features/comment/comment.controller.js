import service from './comment.service.js'; 
import { z } from 'zod';

export const createCommentSchema = z.object({
  content: z
    .string({
      required_error: 'Content is required',
      invalid_type_error: 'Content must be a string'
    })
    .trim()
    .min(1, 'Content cannot be empty')
    .max(50000, 'Content is too large'),
  authorId: z
    .uuid('Author id must be a valid UUID'),
  postId: z
    .uuid('Post id must be a valid UUID'),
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

const getAllByPost = async (req, res) => {
  const id = req.params.id;
  const data = await service.getAllByPost(id);
  res.json(data);
}

const create = async (req, res) => {
  const data = req.validatedBody;
  console.log('Validated body: ', data);
  const id = await service.create(data);
  res.status(201).json({
    id: id,
  });
}

const remove = (req, res) => {
  const id = req.params.id;
  service.remove(id);
  res.status(204);
}

export default {
  get,
  getAll,
  getAllByPost,
  create,
  remove,
}