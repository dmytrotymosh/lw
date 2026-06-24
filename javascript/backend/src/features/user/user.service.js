import repository from './user.repository.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const JWT_SECRET = 'mysuperpupersecretjwtsecret';

const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '12h'
  });
}

const getById = (id) => {
  return repository.getById(id);
}

const getAll = () => {
  return repository.getAll();
}

const getPosts = (id) => {
  return repository.getPosts(id);
}

const getFeedPosts = (id) => {
  return repository.getFeedPosts(id);
}

const register = async (dto) => {
  dto.passwordHash = await bcrypt.hash(dto.password, 12);
  dto.isAdmin = false;
  const id = await repository.create(dto);
  return generateToken({
    id: id
  })
}

const login = async (dto) => {
  const user = await repository.getByEmail(dto.email);
  if (!user) {
    throw new Error(`Wrong email!`);
  }
  const isMatch = await bcrypt.compare(dto.password, user.password_hash);
  if (!isMatch) {
    throw new Error(`Wrong password!`);
  }
  return generateToken({
    id: user.id
  })
}

const update = (dto) => {
  repository.update(dto);
}

const remove = (dto) => {
  repository.remove(dto);
}

export default {
  getById,
  getAll,
  register,
  update,
  remove,
  login,
  getPosts,
  getFeedPosts
}