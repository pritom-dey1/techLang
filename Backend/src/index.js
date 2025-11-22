import express from 'express'
import dotenv from 'dotenv'
import ConnectDB from './Config/DataBaseConnection.js'
import authRouter from './routes/authRoute.js'
import cookieParser from 'cookie-parser'
import { userRouter } from './routes/userRouter.js'
import { chatRouter } from './routes/chatRoute.js'
import cors from "cors"
import courseRouter from './routes/courseRoute.js'
dotenv.config()
const app = express()
const PORT = process.env.PORT || 5000
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }))
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))
app.use(express.json())
app.use("/api/auth", authRouter)
app.use("api/users", userRouter)
app.use("api/chat", chatRouter)
app.use("/api/courses", courseRouter)
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    ConnectDB();
})
