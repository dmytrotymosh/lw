import service from './user.service.js'; 
import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .email('Invalid email')
    .trim()
    .toLowerCase(),
  password: z
    .string()
    .min(4, 'Password must contain at least 4 characters')
    .max(100, 'Password is too long')
});

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2)
    .max(50),
  email: z
    .email()
    .trim()
    .toLowerCase(),
  password: z
    .string()
    .min(2)
    .max(100)
    // .regex(
    //   /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).*$/,
    //   'Password must contain upper-case letter, lower-case letter and digit'
    // )
});

const get = async (req, res) => {
  const id = req.params.id;
  const data = await service.getById(id);
  console.log(data);
  res.json(data);
} 

const getAll = async (req, res) => {
  const data = await service.getAll();
  console.log(data);
  res.json(data);
}

const getPosts = async (req, res) => {
  const id = req.params.id;
  console.log(`Id from url: ${id}`);
  const data = await service.getPosts(id);
  res.json(data);
}

const getFeedPosts = async (req, res) => {
  const id = req.user.id;
  const data = await service.getFeedPosts(id);
  console.log(`Feed data: ` + data);
  res.json(data);
}

const register = async (req, res) => {
  const data = req.body;
  const token = await service.register(data);
  res.status(201).send({
    token: token
  })
}

const login = async (req, res) => {
  const data = req.body;
  try {
    const token = await service.login(data);
    console.log(token);
    res.send({
      token: token
    })
  } catch (error) {
    res.status(400).send({
      message: error.message
    })
  }
}

const remove = (req, res) => {
  const id = req.params.id;
  service.remove(id);
  res.status(204);
}

const profile = (req, res) => {
  res.status(200).send({
    id: req.user.id,
    name: req.user.name,
    email: req.user.email,
    isAdmin: req.user.is_admin
  });
}

export default {
  get,
  getAll,
  getPosts,
  getFeedPosts,
  register,
  remove,
  login,
  profile
}