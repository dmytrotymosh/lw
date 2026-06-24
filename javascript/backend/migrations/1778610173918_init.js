/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.sql(`CREATE EXTENSION IF NOT EXISTS "pgcrypto";`);
  
  pgm.sql(`
    CREATE OR REPLACE FUNCTION update_updated_at_column()
    RETURNS TRIGGER AS $$
    BEGIN
      NEW.updated_at = NOW();
      RETURN NEW;
    END;
    $$ language 'plpgsql';
  `);

  const commonFields = {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()')
    },
    created_at: {
      type: 'timestamp',
      notNull: true,
      default: pgm.func('CURRENT_TIMESTAMP')
    },
    updated_at: {
      type: 'timestamp',
      notNull: true,
      default: pgm.func('CURRENT_TIMESTAMP')
    }
  };

  pgm.createTable('users', {
    ...commonFields,
    name: {
      type: 'text',
      notNull: true
    },
    email: {
      type: 'text',
      notNull: true,
      unique: true
    },
    password_hash: {
      type: 'text',
      notNull: true
    },
    is_admin: {
      type: 'bool',
      notNull: true
    }
  });

  pgm.createTable('categories', {
    ...commonFields,
    name: {
      type: 'text',
      notNull: true,
      unique: true
    }
  });

  pgm.createTable('posts', {
    ...commonFields,
    title: {
      type: 'text',
      notNull: true
    },
    content: {
      type: 'text',
      notNull: true
    },
    author_id: {
      type: 'uuid',
      notNull: true,
      references: 'users(id)',
      onDelete: 'CASCADE'
    },
    category_id: {
      type: 'uuid',
      notNull: false,
      references: 'categories(id)',
      onDelete: 'SET NULL'
    }
  });

  pgm.createTable('comments', {
    ...commonFields,
    content: {
      type: 'text',
      notNull: true
    },
    author_id: {
      type: 'uuid',
      notNull: true,
      references: 'users(id)',
      onDelete: 'CASCADE'
    },
    post_id: {
      type: 'uuid',
      notNull: true,
      references: 'posts(id)',
      onDelete: 'CASCADE'
    }
  });

  pgm.createTable('likes', {
    ...commonFields,
    author_id: {
      type: 'uuid',
      notNull: true,
      references: 'users(id)',
      onDelete: 'CASCADE'
    },
    post_id: {
      type: 'uuid',
      notNull: true,
      references: 'posts(id)',
      onDelete: 'CASCADE'
    }
  });

  const tables = [
    'users',
    'categories',
    'posts',
    'comments',
    'likes'
  ];

  for (const table of tables) {
    pgm.sql(`
      CREATE TRIGGER update_${table}_updated_at
      BEFORE UPDATE ON ${table}
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();
    `);
  }

  pgm.sql(`
  INSERT INTO users (
    name,
    email,
    password_hash,
    is_admin
  )
  VALUES (
    'Admin',
    'admin@blog.com',
    '$2a$10$r6X7FmbpdcZj44n3DrGRWu6m9cfhLUrGBx5IGc0FPBCvskRAVGHM.',
    TRUE
  );
`);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable('comments');
  pgm.dropTable('posts');
  pgm.dropTable('categories');
  pgm.dropTable('users');
  pgm.sql(`DROP FUNCTION IF EXISTS update_updated_at_column;`);
};
