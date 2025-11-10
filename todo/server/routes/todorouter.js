import { Router } from 'express'
import { auth } from '../helper/auth.js'
import { getTasks, postTask, removeTask } from '../controllers/TaskController.js'

const router = Router()

// Public route
router.get('/', getTasks)

// Protected routes
router.post('/create', auth,  postTask)
router.delete('/delete/:id', auth, removeTask)

export default router
