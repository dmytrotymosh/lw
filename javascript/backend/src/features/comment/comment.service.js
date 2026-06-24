import repository from './comment.repository.js';

const getById = (id) => {
  return repository.getById(id);
}

const getAll = () => {
  return repository.getAll();
}

const getAllByPost = (id) => {
  return repository.getAllByPostId(id);
}

const create = (dto) => {
  return repository.create(dto);
}

const update = (dto) => {
  repository.update(dto);
}

const remove = (dto) => {
  repository.remove(dto);
}

export default {
  getById,
  getAllByPost,
  getAll,
  create,
  update,
  remove,
}