import service from './category.service.js'; 
import { z } from 'zod';

export const createCategorySchema = z.object({
  name: z
    .string({
      required_error: 'Name is required',
      invalid_type_error: 'Name must be a string'
    })
    .trim()
    .min(3, 'Name must contain at least 3 characters')
    .max(50, 'Name must contain at most 50 characters')
    .regex(
      /^[a-zA-Zа-яА-ЯіІїЇєЄ0-9\s-]+$/,
      'Name contains invalid characters'
    )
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

const create = async (req, res) => {
  const data = req.validatedBody;
  const id = await service.create(data);
  res.status(201).json({
    id: id,
  });
}

const update = async (req, res) => {
  const id = req.params.id;
  const data = req.validatedBody;
  return res.json(await service.update(id, data));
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
}