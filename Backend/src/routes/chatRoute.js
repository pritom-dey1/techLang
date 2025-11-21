import express from "express";
import { ProtectedRoute } from "../middleware/auth.middleware.js";
import { getStreamTokenController } from "../Controllers/Chat/steamTokenController.js";
export const chatRouter = express.Router();
chatRouter.get("token",ProtectedRoute,getStreamTokenController);