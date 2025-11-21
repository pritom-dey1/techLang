import dotenv from 'dotenv'
import { StreamChat } from 'stream-chat'

dotenv.config()

const apiKey = process.env.STREAM_API_KEY
const apiSecret = process.env.STREAM_API_SECRET

if (!apiKey || !apiSecret) {
  throw new Error("Stream API key and secret must be defined in environment variables")
}

const StreamClient = StreamChat.getInstance(apiKey, apiSecret)

export const upsertStreamUser = async (userData) => {
  try {
    await StreamClient.upsertUser(userData)
    return userData
  } catch (error) {
    console.log(error)
  }
}
export const generateStreamToken = (userId) => {
  try {
    const userId = String(userId)
    const token = StreamClient.createToken(userId)
    return token
  } catch (error) {
    console.log(error)
  }
}