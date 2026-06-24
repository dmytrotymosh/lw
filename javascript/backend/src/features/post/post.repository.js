import pool from '../../common/database/db.js';

const getById = async (id) => {
  const result = await pool.query(`
    SELECT
      p.id,
      p.title,
      p.content,
      p.author_id,
      p.category_id,
      p.created_at,
      p.updated_at,
      c.name AS category_name,
      u.name AS author_name
    FROM posts p
    LEFT JOIN categories c
      ON p.category_id = c.id
    JOIN users u
      ON p.author_id = u.id
    WHERE p.id = $1
    `, [id]
  );
  return result.rows[0] ?? null;
};

const getAll = async () => {
  const result = await pool.query(`
    SELECT *
    FROM posts
  `);
  return result.rows;
};

const getCommentsByPost = async (id) => {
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

const getByCategory = async (id) => {
  const result = await pool.query(`
    SELECT *
    FROM posts
    WHERE category_id = $1
  `, [id]);
  return result.rows;
}

const create = async ({ content, title, authorId, categoryId }) => {
  const result = await pool.query(`
    INSERT INTO posts (content, title, author_id, category_id)
    VALUES ($1, $2, $3, $4)
    RETURNING id
  `, [content, title, authorId, categoryId]);
  return result.rows[0].id;
};

const update = async ({ id, name, content }) => {
  await pool.query(`
    UPDATE categories
    SET name = $1, content = $2
    WHERE id = $3
  `, [name, content, id]);
};

const remove = async (id) => {
  await pool.query(`
    DELETE FROM posts
    WHERE id = $1
  `, [id]);
};

export default {
  getById,
  getAll,
  create,
  update,
  remove,
  getCommentsByPost,
};