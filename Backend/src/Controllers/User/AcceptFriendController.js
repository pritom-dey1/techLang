import mongoose from "mongoose";
import AddFriend from "../../Models/addFriend.js";
import User from "../../Models/UserModel.js";

export const AcceptFriendController = async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        const { id } = req.params;

        const friendRequest = await AddFriend.findById(id).session(session);
        if (!friendRequest) {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).json({ success: false, message: "Friend request not found" });
        }

        if (friendRequest.recipientId.toString() !== req.user.id) {
            await session.abortTransaction();
            session.endSession();
            return res.status(403).json({ success: false, message: "You are not authorized to accept this friend request" });
        }

        friendRequest.status = "accepted";
        await friendRequest.save({ session });

        await User.findByIdAndUpdate(
            friendRequest.senderId,
            { $addToSet: { friends: friendRequest.recipientId } },
            { session }
        );

        await User.findByIdAndUpdate(
            friendRequest.recipientId,
            { $addToSet: { friends: friendRequest.senderId } },
            { session }
        );

        await session.commitTransaction();
        session.endSession();

        res.status(200).json({ success: true, message: "Friend request accepted" });
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        console.error(error);
        res.status(500).json({ success: false, message: "Error accepting friend request" });
    }
};
