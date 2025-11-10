import { hash, compare } from 'bcrypt'
import jwt from 'jsonwebtoken'
import { insertUser, findUserByEmail } from '../models/User.js'
import { ApiError } from '../helper/ApiError.js'

const { sign } = jwt

export const signup = async (req, res, next) => {
  try {
    const { user } = req.body
    if (!user || !user.email || !user.password) {
      return next(new ApiError('Email and password are required', 400))
    }

    const hashedPassword = await hash(user.password, 10)

    try {
      const result = await insertUser(user.email, hashedPassword)
      return res.status(201).json({
        id: result.rows[0].id,
        email: result.rows[0].email
      })
    } catch (error) {
      // PostgreSQL unique violation code
      if (error.code === '23505') {
        return next(new ApiError('Email already exists', 409))
      }
      return next(error)
    }

  } catch (error) {
    return next(error)
  }
}

export const signin = async (req, res, next) => {
  try {
    const { user } = req.body
    if (!user || !user.email || !user.password) {
      return next(new ApiError('Email and password are required', 400))
    }

    const result = await findUserByEmail(user.email)
    if (result.rows.length === 0) {
      return next(new ApiError('User not found', 404))
    }

    const dbUser = result.rows[0]
    const isMatch = await compare(user.password, dbUser.password)
    if (!isMatch) {
      return next(new ApiError('Invalid password', 401))
    }

    const token = sign({ user: dbUser.email }, process.env.JWT_SECRET_KEY)

    return res.status(200).json({
      id: dbUser.id,
      email: dbUser.email,
      token
    })
  } catch (error) {
    return next(error)
  }
}
