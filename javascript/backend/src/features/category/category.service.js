import repository from './category.repository.js';

const getById = (id) => {
  return repository.getById(id);
}

const getAll = () => {
  return repository.getAll();
}

const create = (dto) => {
  return repository.create(dto);
}

const update = (id, dto) => {
  const { name } = dto;
  return repository.update(id, name);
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
}