import AddFriend from "../../Models/addFriend.js"

export const getFriendsRequestController = async (req, res) => {
    try {
        const incomingRequests = await AddFriend.find({
            recipientId: req.user.id,
            status: "pending"
        }).populate("senderId", "FullName Email profilePic LearningLanguage NativeLanguage location");
        const acceptedRequests = await AddFriend.find({
            recipientId: req.user.id,
            status: "accepted"
        }).populate("senderId", "FullName Email profilePic LearningLanguage NativeLanguage location");
        const rejectedRequests = await AddFriend.find({
            recipientId: req.user.id,
            status: "rejected"
        }).populate("senderId", "FullName Email profilePic LearningLanguage NativeLanguage location");
        res.status(200).json({
            incomingRequests,
            acceptedRequests,
            rejectedRequests
        })
 
    } catch (error) {
        console.log(error);
    res.status(500).json({
      success: false,
      message: "Error fetching friend requests"
    });
    }
}