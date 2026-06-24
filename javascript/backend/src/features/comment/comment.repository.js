import pool from '../../common/database/db.js';

const getById = async (id) => {
  const result = await pool.query(`
    SELECT 
      c.id,
      c.content,
      c.created_at,
      c.updated_at,
      c.post_id,
      c.author_id,
      u.name as author_name
    FROM comments c
    JOIN users u
      ON c.author_id = u.id
    WHERE c.id = $1
  `, [id]);

  return result.rows[0] ?? null;
};

const getAllByPost = async (id) => {
  const result = await pool.query(`
      SELECT 
        c.id,
        c.content,
        c.created_at,
        c.updated_at,
        c.post_id,
        c.author_id,
        u.name AS author_name
      FROM comments c
      JOIN users u
      ON c.author_id = u.id
      WHERE post_id = $1
    `, [id]
  );
  return result.rows;
}

const getByAuthorId = async (id) => {
  const result = await pool.query(`
      SELECT *
      FROM comments
      WHERE post_id = $1
    `, [id]
  );
  return result.rows;
}

const getAll = async () => {
  const result = await pool.query(`
    SELECT *
    FROM comments
  `);
  return result.rows;
};

const create = async ({ content, postId, authorId }) => {
  const result = await pool.query(`
    INSERT INTO comments (content, post_id, author_id)
    VALUES ($1, $2, $3)
    RETURNING id
  `, [content, postId, authorId]);
  return result.rows[0].id;
};

const update = async ({ id, name }) => {
  await pool.query(`
    UPDATE categories
    SET name = $1
    WHERE id = $2
  `, [name, id]);
};

const remove = async (id) => {
  await pool.query(`
    DELETE FROM comments
    WHERE id = $1
  `, [id]);
};

export default {
  getById,
  getAllByPost,
  getAll,
  create,
  update,
  remove
};