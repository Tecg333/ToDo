import express from 'express'
import cors from 'cors'
import todoRouter from './routes/todorouter.js'
import userRouter from './routes/userRouter.js';




const port = process.env.PORT
const app = express()
app.use(express.json())
app.use(cors())
app.use(express.urlencoded({ extended: false }))
app.use('/user', userRouter)
app.use('/', todoRouter)








app.use((err, req, res, next) => {
    const statusCode = err.status || 500
    res.status(statusCode).json({
        error: {
            message: err.message,
            status: statusCode
        }
    })
})

app.listen(port, () => console.log(`Running on port ${port}`));
