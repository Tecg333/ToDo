import { pool } from '../helper/db.js'

const insertUser = async (email, hashedPassword) => {
  return await pool.query(
    'INSERT INTO account (email, password) VALUES ($1, $2) RETURNING id, email',
    [email, hashedPassword]
  )
}

const findUserByEmail = async (email) => {
  return await pool.query('SELECT * FROM account WHERE email = $1', [email])
}

export { insertUser, findUserByEmail }
