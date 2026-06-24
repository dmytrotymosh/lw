import repository from './post.repository.js';

const getById = (id) => {
  return repository.getById(id);
}

const getCommentsByPost = (id) => {
  return repository.getCommentsByPost(id);
}

const getAll = () => {
  return repository.getAll();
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
  getAll,
  create,
  update,
  remove,
  getCommentsByPost,
}