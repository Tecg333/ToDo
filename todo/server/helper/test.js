import fs from 'fs';
import path from 'path';
import { pool } from './db.js';
import jwt from 'jsonwebtoken';
import { hash } from 'bcrypt';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Reset the database
const initializeTestDb = async () => {
  const sqlPath = path.resolve(__dirname, '../todo.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');
  try {
    await pool.query(sql);
    console.log('Test database initialized successfully');
  } catch (err) {
    console.error('Error initializing test database:', err);
    throw err;
  }
};

// Insert a test user
const insertTestUser = (user) => {
    hash(user.password, 10, (err, hashedPassword) => {
        if (err) {
            console.error('Error hashing password:', err);
            return;
        }
        pool.query(
            'INSERT INTO account (email, password) VALUES ($1, $2)',
            [user.email, hashedPassword],
            (err, result) => {
                if (err) {
                    console.error('Error inserting test user:', err);
                } else {
                    console.log('Test user inserted successfully');
                }
            }
        );
    });
};


// Generate JWT token
const getToken = (email) => {
  return jwt.sign({ email }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' });
};

export { initializeTestDb, insertTestUser, getToken };
