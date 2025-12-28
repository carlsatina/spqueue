import { RequestHandler, Router }from 'express'
import { PrismaClient } from '@prisma/client'
import * as dotenv from 'dotenv'
import { login, register, getProfile } from '../controller/authController'

dotenv.config()

const makeRouter = (
    dbClient: PrismaClient,
    authenticateUser: RequestHandler
): Router => {
    const router = Router()

    // Login
    router.post('/login', login)

    // Register
    router.post('/register', register)

    // Get Profile
    router.get('/profile', authenticateUser, getProfile)

  
    return router
}

export default makeRouter
