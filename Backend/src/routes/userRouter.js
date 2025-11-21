import express from "express";
import { ProtectedRoute } from "../middleware/auth.middleware.js";
import { MyFriendsController } from "../Controllers/User/MyFriends.js";
import { recommendableUsersController } from "../Controllers/User/recommendableUsersController.js";
import { AddFriendController } from "../Controllers/User/AddFriendController.js";
import { AcceptFriendController } from "../Controllers/User/AcceptFriendController.js";
import { getFriendsRequestController } from "../Controllers/User/getFriendsRequestController.js";
import { getOngoingController } from "../Controllers/User/getOngoingController.js";

export const userRouter = express.Router()
userRouter.get("/recommendableUsers", ProtectedRoute, recommendableUsersController)
userRouter.get("/MyFriends", ProtectedRoute, MyFriendsController)
userRouter.post("/AddFriend/:id", ProtectedRoute, AddFriendController)
userRouter.put("/AddFriend/:id/accept", ProtectedRoute, AcceptFriendController)
userRouter.get("/friends-request", ProtectedRoute, getFriendsRequestController)
userRouter.get("/ongoing",ProtectedRoute,getOngoingController
)