import pool from '../../common/database/db.js';

const getById = async (id) => {
  const result = await pool.query(`
    SELECT *
    FROM categories
    WHERE id = $1
    `, [id]
  );
  return result.rows[0] ?? null;
};

const getAll = async () => {
  const result = await pool.query(`
    SELECT *
    FROM categories
  `);
  return result.rows;
};

const create = async ({ name }) => {
  const result = await pool.query(`
    INSERT INTO categories (name)
    VALUES ($1)
    RETURNING id
  `, [name]);
  return result.rows[0].id;
};

const update = async (id, name) => {
  console.log(`Repository function, id: ${id}, name: ${name}`);
  const result = await pool.query(`
    UPDATE categories
    SET name = $1
    WHERE id = $2
    RETURNING *
  `, [name, id]);
  if (result.rowsCount == 0) {
    throw new Error('Cannot update category!');
  } else {
    return result.rows[0];
  }
};

const remove = async (id) => {
  await pool.query(`
    DELETE FROM categories
    WHERE id = $1
  `, [id]);
};

export default {
  getById,
  getAll,
  create,
  update,
  remove
};