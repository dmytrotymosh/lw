import pool from '../../common/database/db.js';

const getById = async (id) => {
  const result = await pool.query(`
    SELECT *
    FROM users
    WHERE id = $1
    `, [id]
  );
  return result.rows[0] ?? null;
};

const getByEmail = async (email) => {
  const result = await pool.query(`
    SELECT *
    FROM users
    WHERE email = $1
    `, [email]
  );
  return result.rows[0] ?? null;
}

const getAll = async () => {
  const result = await pool.query(`
    SELECT *
    FROM users
  `);
  return result.rows;
};

const getPosts = async (id) => {
  console.log(`User id in repository: ${id}`);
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
    WHERE p.author_id = $1
  `, [id]);
  return result.rows;
}

const getFeedPosts = async (id) => {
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
    WHERE p.author_id <> $1
  `, [id]);
  return result.rows;
}

const create = async ({ name, email, passwordHash, isAdmin }) => {
  const result = await pool.query(`
    INSERT INTO users (
      name,
      email,
      password_hash,
      is_admin
    )
    VALUES ($1, $2, $3, $4)
    RETURNING id
  `, [name, email, passwordHash, isAdmin]);
  return result.rows[0].id;
};

const update = async ({ id, name, email, password_hash, is_admin }) => {
  await pool.query(`
    UPDATE users
    SET
      name = $1,
      email = $2,
      password_hash = $3,
      is_admin = $4
    WHERE id = $5
  `, [name, email, password_hash, is_admin, id]);
};

const remove = async (id) => {
  await pool.query(`
    DELETE FROM users
    WHERE id = $1
  `, [id]);
};

export default {
  getById,
  getByEmail,
  getAll,
  getPosts,
  getFeedPosts,
  create,
  update,
  remove
};