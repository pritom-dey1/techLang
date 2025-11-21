import user from "../../Models/UserModel.js";

 export const MyFriendsController = async (req, res) => {
  try {
    const User = await user.findById(req.user.id).select("friends").populate("friends", "FullName profilePic NativeLanguage LearningLanguage " );
    res.status(200).json(User.friends);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching friends",
    });
  }
 }