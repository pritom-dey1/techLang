import AddFriend from "../../Models/addFriend.js";

export const getOngoingController = async (req, res) => {
    try {
        const ongoing = await AddFriend.find({
            senderId: req.user.id,
            status: "pending"
        }).populate("recipientId", "FullName Email profilePic LearningLanguage NativeLanguage location");
        res.status(200).json(ongoing);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error fetching ongoing friend requests"
        });
    }
}