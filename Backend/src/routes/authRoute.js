import express from 'express'

import { ProtectedRoute } from '../middleware/auth.middleware.js'
import { signup } from '../Controllers/Auth/SingUpControllers.js'
import { login } from '../Controllers/Auth/LogInControllers.js'
import { logout } from '../Controllers/Auth/LogoutControllers.js'
import { onboarding } from '../Controllers/Auth/onboardingController.js'


const authRouter = express.Router()

authRouter.post('/signup', signup)

authRouter.post('/login', login)

authRouter.post('/logout', logout)

authRouter.post('/onboarding', ProtectedRoute, onboarding)

authRouter.get('/me',ProtectedRoute, (req, res) => {
    res.status(200).json({ user: req.user });
})
export default authRouter
